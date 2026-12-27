import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { Show } from "@/modules/show";
import { ShowKeys } from "@/modules/show/hooks/keys";
import type { ShowWatchlistApiCreateEntryRequest } from "@/services";

import type { ShowWatchlist, ShowWatchlistEntry } from "../models";
import { ShowWatchlistKeys, ShowWatchlistMutationScope } from "./keys";

type Context = {
    previousWatchlist?: ShowWatchlist;
    previousEntry?: ShowWatchlistEntry;
};

type ShowWatchlistEntrySaveRequest =
    ShowWatchlistApiCreateEntryRequest["saveShowWatchlistEntryRequest"];

export const useSaveShowWatchlistEntry = () => {
    const queryClient = useQueryClient();
    const { showWatchlist } = useFramerateServices();

    return useMutation<
        ShowWatchlistEntry | null,
        unknown,
        ShowWatchlistEntrySaveRequest,
        Context
    >({
        scope: ShowWatchlistMutationScope,
        mutationFn: (saveShowWatchlistEntryRequest) =>
            showWatchlist.createEntry({ saveShowWatchlistEntryRequest }),
        onMutate: async ({ showId }) => {
            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: ShowWatchlistKeys.base,
                }),
                queryClient.cancelQueries({
                    queryKey: ShowWatchlistKeys.entry(showId),
                }),
            ]);

            const previousWatchlist = queryClient.getQueryData<ShowWatchlist>(
                ShowWatchlistKeys.base,
            );
            const previousEntry = queryClient.getQueryData<ShowWatchlistEntry>(
                ShowWatchlistKeys.entry(showId),
            );

            let showDetails = queryClient.getQueryData<Show>(
                ShowKeys.details(showId),
            );

            if (!showDetails) {
                showDetails = queryClient
                    .getQueryData<Show[]>(ShowKeys.popular())
                    ?.find(({ id }) => id === showId);
            }

            const newEntry = {
                ...showDetails,
                showId,
                updatedAt: new Date().toISOString(),
                name: showDetails?.name ?? "Loading...",
            } satisfies ShowWatchlistEntry;

            queryClient.setQueryData<ShowWatchlist>(
                ShowWatchlistKeys.base,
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
            queryClient.setQueryData<ShowWatchlistEntry>(
                ShowWatchlistKeys.entry(showId),
                newEntry,
            );

            return { previousWatchlist, previousEntry };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!context) return;

            queryClient.setQueryData<ShowWatchlist>(
                ShowWatchlistKeys.base,
                context.previousWatchlist,
            );
            queryClient.setQueryData<ShowWatchlistEntry>(
                ShowWatchlistKeys.entry(params.showId),
                context.previousEntry,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: ShowWatchlistKeys.base,
            }),
    });
};
