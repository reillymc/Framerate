import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    BuildSaveRequest,
    ShowCollectionApiCreateRequest,
    ShowCollectionApiUpdateRequest,
} from "@/services";

import type { ShowCollection } from "../models";
import { ShowCollectionKeys, ShowCollectionMutationScope } from "./keys";

type Context = {
    previousCollections?: ShowCollection[];
    previousCollection?: ShowCollection;
};

type ShowCollectionSaveRequest = BuildSaveRequest<
    ShowCollectionApiCreateRequest,
    ShowCollectionApiUpdateRequest,
    never,
    "collectionId",
    "newShowCollection",
    "updatedCollection"
>;

export const useSaveShowCollection = () => {
    const queryClient = useQueryClient();
    const { showCollections } = useFramerateServices();

    return useMutation<
        ShowCollection | null,
        unknown,
        ShowCollectionSaveRequest,
        Context
    >({
        scope: ShowCollectionMutationScope,
        mutationFn: ({ collectionId, ...collection }) =>
            collectionId
                ? showCollections.update({
                      collectionId,
                      updatedCollection: collection,
                  })
                : showCollections.create({ newShowCollection: collection }),
        onMutate: async ({ collectionId, ...collection }) => {
            if (!collectionId) return {};

            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: ShowCollectionKeys.base,
                }),
                queryClient.cancelQueries({
                    queryKey: ShowCollectionKeys.collection(collectionId),
                }),
            ]);

            const previousCollections = queryClient.getQueryData<
                ShowCollection[]
            >(ShowCollectionKeys.base);
            const previousCollection = queryClient.getQueryData<ShowCollection>(
                ShowCollectionKeys.collection(collectionId),
            );

            queryClient.setQueryData<ShowCollection>(
                ShowCollectionKeys.collection(collectionId),
                (current) =>
                    current ? { ...current, ...collection } : current,
            );
            queryClient.setQueryData<ShowCollection[]>(
                ShowCollectionKeys.base,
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
                queryClient.setQueryData<ShowCollection[]>(
                    ShowCollectionKeys.base,
                    context.previousCollections,
                );
            }
            queryClient.setQueryData<ShowCollection>(
                ShowCollectionKeys.collection(collectionId),
                context.previousCollection,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: ShowCollectionKeys.base,
            }),
    });
};
