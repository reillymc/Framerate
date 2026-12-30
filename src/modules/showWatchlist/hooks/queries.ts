import { queryOptions, skipToken } from "@tanstack/react-query";

import type { ShowWatchlistApiInterface } from "@/services";
import { getErrorStatus } from "@/services/errors";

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
                    : async ({ signal }) => {
                          try {
                              return await showWatchlist.findEntry(
                                  { showId },
                                  { signal },
                              );
                          } catch (error) {
                              // 404 is expected when an item is not found on a watchlist
                              if (getErrorStatus(error) === 404) return null;
                              throw error;
                          }
                      },
            retry: false,
        }),
};
