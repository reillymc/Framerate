import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useSession } from "@/modules/auth";
import type { Movie } from "@/modules/movie";
import { MovieKeys } from "@/modules/movie/hooks/keys";
import type { MovieCollectionApiCreateEntryRequest } from "@/services";

import type { MovieCollection, MovieEntry } from "../models";
import { MovieCollectionKeys, MovieCollectionMutationScope } from "./keys";

type Context = {
    previousCollection?: MovieCollection;
    previousMovieCollections?: string[];
};

type MovieCollectionEntrySaveRequest = Pick<
    MovieCollectionApiCreateEntryRequest,
    "collectionId"
> &
    MovieCollectionApiCreateEntryRequest["saveMovieCollectionEntryRequest"];

export const useSaveMovieCollectionEntry = () => {
    const queryClient = useQueryClient();
    const { movieCollections } = useFramerateServices();
    const { userId = "" } = useSession();

    return useMutation<
        MovieEntry | null,
        unknown,
        MovieCollectionEntrySaveRequest,
        Context
    >({
        scope: MovieCollectionMutationScope,
        mutationFn: (params) =>
            movieCollections.createEntry({
                ...params,
                saveMovieCollectionEntryRequest: params,
            }),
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

            let movieDetails = queryClient.getQueryData<Movie>(
                MovieKeys.details(movieId),
            );

            if (!movieDetails) {
                movieDetails = queryClient
                    .getQueryData<Movie[]>(MovieKeys.popular())
                    ?.find(({ id }) => id === movieId);
            }

            const newEntry: MovieEntry = {
                ...movieDetails,
                collectionId,
                movieId,
                userId,
                updatedAt: new Date().toISOString(),
                title: movieDetails?.title ?? "Loading...",
            };

            queryClient.setQueryData<MovieCollection>(
                MovieCollectionKeys.collection(collectionId),
                (current) =>
                    current && {
                        ...current,
                        entries: [
                            ...(current.entries ?? []).filter(
                                (entry) => entry.movieId !== movieId,
                            ),
                            newEntry,
                        ],
                    },
            );
            queryClient.setQueryData<string[]>(
                MovieCollectionKeys.byMovie(movieId),
                (current) => [
                    ...(current ?? []).filter((id) => id !== collectionId),
                    collectionId,
                ],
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
