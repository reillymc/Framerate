import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    DeleteResponse,
    ShowCollectionApiDeleteEntryRequest,
} from "@/services";

import type { ShowCollection } from "../models";
import { ShowCollectionKeys, ShowCollectionMutationScope } from "./keys";

type Context = {
    previousCollection?: ShowCollection;
    previousShowCollections?: string[];
};

export const useDeleteShowCollectionEntry = () => {
    const queryClient = useQueryClient();
    const { showCollections } = useFramerateServices();

    return useMutation<
        DeleteResponse | null,
        unknown,
        ShowCollectionApiDeleteEntryRequest,
        Context
    >({
        scope: ShowCollectionMutationScope,
        mutationFn: (params) => showCollections.deleteEntry(params),
        onMutate: async ({ collectionId, showId }) => {
            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: ShowCollectionKeys.collection(collectionId),
                }),
                queryClient.cancelQueries({
                    queryKey: ShowCollectionKeys.byShow(showId),
                }),
            ]);

            const previousCollection = queryClient.getQueryData<ShowCollection>(
                ShowCollectionKeys.collection(collectionId),
            );
            const previousShowCollections = queryClient.getQueryData<string[]>(
                ShowCollectionKeys.byShow(showId),
            );

            queryClient.setQueryData<ShowCollection>(
                ShowCollectionKeys.collection(collectionId),
                (current) =>
                    current && {
                        ...current,
                        entries: current.entries?.filter(
                            (show) => show.showId !== showId,
                        ),
                    },
            );
            queryClient.setQueryData<string[]>(
                ShowCollectionKeys.byShow(showId),
                (current) => current?.filter((id) => id !== collectionId),
            );

            return { previousCollection, previousShowCollections };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!context) return;

            queryClient.setQueryData<ShowCollection>(
                ShowCollectionKeys.collection(params.collectionId),
                context.previousCollection,
            );
            queryClient.setQueryData<string[]>(
                ShowCollectionKeys.byShow(params.showId),
                context.previousShowCollections,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: ShowCollectionKeys.base,
            }),
    });
};
