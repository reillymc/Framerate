import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    DeleteResponse,
    MovieCollectionApiDeleteEntryRequest,
} from "@/services";

import type { MovieCollection } from "../models";
import { MovieCollectionKeys, MovieCollectionMutationScope } from "./keys";

type Context = {
    previousCollection?: MovieCollection;
    previousMovieCollections?: string[];
};

export const useDeleteMovieCollectionEntry = () => {
    const queryClient = useQueryClient();
    const { movieCollections } = useFramerateServices();

    return useMutation<
        DeleteResponse | null,
        unknown,
        MovieCollectionApiDeleteEntryRequest,
        Context
    >({
        scope: MovieCollectionMutationScope,
        mutationFn: (params) => movieCollections.deleteEntry(params),
        onMutate: async ({ collectionId, movieId }) => {
            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: MovieCollectionKeys.collection(collectionId),
                }),
                queryClient.cancelQueries({
                    queryKey: MovieCollectionKeys.byMovie(movieId),
                }),
            ]);

            const previousCollection =
                queryClient.getQueryData<MovieCollection>(
                    MovieCollectionKeys.collection(collectionId),
                );
            const previousMovieCollections = queryClient.getQueryData<string[]>(
                MovieCollectionKeys.byMovie(movieId),
            );

            queryClient.setQueryData<MovieCollection>(
                MovieCollectionKeys.collection(collectionId),
                (current) =>
                    current && {
                        ...current,
                        entries: current.entries?.filter(
                            (movie) => movie.movieId !== movieId,
                        ),
                    },
            );
            queryClient.setQueryData<string[]>(
                MovieCollectionKeys.byMovie(movieId),
                (current) => current?.filter((id) => id !== collectionId),
            );

            return { previousCollection, previousMovieCollections };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!context) return;

            queryClient.setQueryData<MovieCollection>(
                MovieCollectionKeys.collection(params.collectionId),
                context.previousCollection,
            );
            queryClient.setQueryData<string[]>(
                MovieCollectionKeys.byMovie(params.movieId),
                context.previousMovieCollections,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: MovieCollectionKeys.base,
            }),
    });
};
