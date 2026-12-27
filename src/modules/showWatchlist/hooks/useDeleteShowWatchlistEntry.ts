import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    DeleteResponse,
    ShowWatchlistApiDeleteEntryRequest,
} from "@/services";

import type { ShowWatchlist, ShowWatchlistEntry } from "../models";
import { ShowWatchlistKeys, ShowWatchlistMutationScope } from "./keys";

type Context = {
    previousWatchlist?: ShowWatchlist;
    previousEntry?: ShowWatchlistEntry;
};

export const useDeleteShowWatchlistEntry = () => {
    const queryClient = useQueryClient();
    const { showWatchlist } = useFramerateServices();

    return useMutation<
        DeleteResponse | null,
        unknown,
        ShowWatchlistApiDeleteEntryRequest,
        Context
    >({
        scope: ShowWatchlistMutationScope,
        mutationFn: (params) => showWatchlist.deleteEntry(params),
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

            queryClient.setQueryData<ShowWatchlist>(
                ShowWatchlistKeys.base,
                (current) =>
                    current && {
                        ...current,
                        entries: current.entries?.filter(
                            (show) => show.showId !== showId,
                        ),
                    },
            );
            queryClient.setQueryData<ShowWatchlistEntry | null>(
                ShowWatchlistKeys.entry(showId),
                null,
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
