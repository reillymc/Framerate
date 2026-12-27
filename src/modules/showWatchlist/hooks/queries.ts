import { queryOptions, skipToken } from "@tanstack/react-query";

import type { ShowWatchlistApiInterface } from "@/services";

import { ShowWatchlistKeys } from "./keys";

export const showWatchlistQueries = {
    list: (showWatchlist: ShowWatchlistApiInterface) =>
        queryOptions({
            queryKey: ShowWatchlistKeys.base,
            queryFn: ({ signal }) => showWatchlist.find({ signal }),
        }),
    details: (
        showWatchlist: ShowWatchlistApiInterface,
        showId: number | undefined,
    ) =>
        queryOptions({
            queryKey: ShowWatchlistKeys.entry(showId),
            queryFn:
                showId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          showWatchlist.findEntry({ showId }, { signal }),
            retry: false,
            // Missing entries are a normal result.
            throwOnError: false,
        }),
};
