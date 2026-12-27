import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    BuildSaveRequest,
    MovieCollectionApiCreateRequest,
    MovieCollectionApiUpdateRequest,
} from "@/services";

import type { MovieCollection } from "../models";
import { MovieCollectionKeys, MovieCollectionMutationScope } from "./keys";

type Context = {
    previousCollections?: MovieCollection[];
    previousCollection?: MovieCollection;
};

type MovieCollectionSaveRequest = BuildSaveRequest<
    MovieCollectionApiCreateRequest,
    MovieCollectionApiUpdateRequest,
    never,
    "collectionId",
    "newMovieCollection",
    "updatedCollection"
>;

export const useSaveMovieCollection = () => {
    const queryClient = useQueryClient();
    const { movieCollections } = useFramerateServices();

    return useMutation<
        MovieCollection | null,
        unknown,
        MovieCollectionSaveRequest,
        Context
    >({
        scope: MovieCollectionMutationScope,
        mutationFn: ({ collectionId, ...collection }) =>
            collectionId
                ? movieCollections.update({
                      collectionId,
                      updatedCollection: collection,
                  })
                : movieCollections.create({ newMovieCollection: collection }),
        onMutate: async ({ collectionId, ...collection }) => {
            if (!collectionId) return {};

            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: MovieCollectionKeys.base,
                }),
                queryClient.cancelQueries({
                    queryKey: MovieCollectionKeys.collection(collectionId),
                }),
            ]);

            const previousCollections = queryClient.getQueryData<
                MovieCollection[]
            >(MovieCollectionKeys.base);
            const previousCollection =
                queryClient.getQueryData<MovieCollection>(
                    MovieCollectionKeys.collection(collectionId),
                );

            queryClient.setQueryData<MovieCollection>(
                MovieCollectionKeys.collection(collectionId),
                (current) =>
                    current ? { ...current, ...collection } : current,
            );
            queryClient.setQueryData<MovieCollection[]>(
                MovieCollectionKeys.base,
                (current) =>
                    current?.map((existing) =>
                        existing.collectionId === collectionId
                            ? { ...existing, ...collection }
                            : existing,
                    ),
            );

            return { previousCollections, previousCollection };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!context) return;

            const { collectionId } = params;
            if (!collectionId) return;

            if (context.previousCollections) {
                queryClient.setQueryData<MovieCollection[]>(
                    MovieCollectionKeys.base,
                    context.previousCollections,
                );
            }
            queryClient.setQueryData<MovieCollection>(
                MovieCollectionKeys.collection(collectionId),
                context.previousCollection,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: MovieCollectionKeys.base,
            }),
    });
};
