import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    DeleteResponse,
    ShowCollectionApiDeleteRequest,
} from "@/services";

import type { ShowCollection } from "../models";
import { ShowCollectionKeys, ShowCollectionMutationScope } from "./keys";

type Context = {
    previousCollections?: ShowCollection[];
};

export const useDeleteShowCollection = () => {
    const queryClient = useQueryClient();
    const { showCollections } = useFramerateServices();

    return useMutation<
        DeleteResponse | null,
        unknown,
        ShowCollectionApiDeleteRequest,
        Context
    >({
        scope: ShowCollectionMutationScope,
        mutationFn: (params) => showCollections._delete(params),
        onMutate: async ({ collectionId }) => {
            await queryClient.cancelQueries({
                queryKey: ShowCollectionKeys.base,
            });

            const previousCollections = queryClient.getQueryData<
                ShowCollection[]
            >(ShowCollectionKeys.base);

            queryClient.setQueryData<ShowCollection[]>(
                ShowCollectionKeys.base,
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

            queryClient.setQueryData<ShowCollection[]>(
                ShowCollectionKeys.base,
                context.previousCollections,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: ShowCollectionKeys.base,
            }),
    });
};
