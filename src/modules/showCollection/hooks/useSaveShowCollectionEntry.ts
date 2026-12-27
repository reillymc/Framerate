import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useSession } from "@/modules/auth";
import type { Show } from "@/modules/show";
import { ShowKeys } from "@/modules/show/hooks/keys";
import type { ShowCollectionApiCreateEntryRequest } from "@/services";

import type { ShowCollection, ShowEntry } from "../models";
import { ShowCollectionKeys, ShowCollectionMutationScope } from "./keys";

type Context = {
    previousCollection?: ShowCollection;
    previousShowCollections?: string[];
};

type ShowCollectionEntrySaveRequest = Pick<
    ShowCollectionApiCreateEntryRequest,
    "collectionId"
> &
    ShowCollectionApiCreateEntryRequest["saveShowCollectionEntryRequest"];

export const useSaveShowCollectionEntry = () => {
    const queryClient = useQueryClient();
    const { showCollections } = useFramerateServices();
    const { userId = "" } = useSession();

    return useMutation<
        ShowEntry | null,
        unknown,
        ShowCollectionEntrySaveRequest,
        Context
    >({
        scope: ShowCollectionMutationScope,
        mutationFn: (params) =>
            showCollections.createEntry({
                ...params,
                saveShowCollectionEntryRequest: params,
            }),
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

            let showDetails = queryClient.getQueryData<Show>(
                ShowKeys.details(showId),
            );

            if (!showDetails) {
                showDetails = queryClient
                    .getQueryData<Show[]>(ShowKeys.popular())
                    ?.find(({ id }) => id === showId);
            }

            const newEntry: ShowEntry = {
                ...showDetails,
                collectionId,
                showId,
                userId,
                updatedAt: new Date().toISOString(),
                name: showDetails?.name ?? "Loading...",
            };

            queryClient.setQueryData<ShowCollection>(
                ShowCollectionKeys.collection(collectionId),
                (current) =>
                    current && {
                        ...current,
                        entries: [
                            ...(current.entries ?? []).filter(
                                (entry) => entry.showId !== showId,
                            ),
                            newEntry,
                        ],
                    },
            );
            queryClient.setQueryData<string[]>(
                ShowCollectionKeys.byShow(showId),
                (current) => [
                    ...(current ?? []).filter((id) => id !== collectionId),
                    collectionId,
                ],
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
