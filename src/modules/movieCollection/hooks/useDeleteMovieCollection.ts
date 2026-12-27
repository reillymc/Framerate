import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    DeleteResponse,
    MovieCollectionApiDeleteRequest,
} from "@/services";

import type { MovieCollection } from "../models";
import { MovieCollectionKeys, MovieCollectionMutationScope } from "./keys";

type Context = {
    previousCollections?: MovieCollection[];
};

export const useDeleteMovieCollection = () => {
    const queryClient = useQueryClient();
    const { movieCollections } = useFramerateServices();

    return useMutation<
        DeleteResponse | null,
        unknown,
        MovieCollectionApiDeleteRequest,
        Context
    >({
        scope: MovieCollectionMutationScope,
        mutationFn: (params) => movieCollections._delete(params),
        onMutate: async ({ collectionId }) => {
            await queryClient.cancelQueries({
                queryKey: MovieCollectionKeys.base,
            });

            const previousCollections = queryClient.getQueryData<
                MovieCollection[]
            >(MovieCollectionKeys.base);

            queryClient.setQueryData<MovieCollection[]>(
                MovieCollectionKeys.base,
                (current) =>
                    current?.filter(
                        (collection) =>
                            collection.collectionId !== collectionId,
                    ),
            );

            return { previousCollections };
        },
        onError: (error, _, context) => {
            console.warn(error);
            if (!context) return;

            queryClient.setQueryData<MovieCollection[]>(
                MovieCollectionKeys.base,
                context.previousCollections,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: MovieCollectionKeys.base,
            }),
    });
};
