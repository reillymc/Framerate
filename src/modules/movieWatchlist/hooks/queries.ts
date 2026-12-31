import { queryOptions, skipToken } from "@tanstack/react-query";

import type { MovieWatchlistApiInterface } from "@/services";
import { getErrorStatus } from "@/services/errors";

import { MovieWatchlistKeys } from "./keys";

export const movieWatchlistQueries = {
    list: (movieWatchlist: MovieWatchlistApiInterface) =>
        queryOptions({
            queryKey: MovieWatchlistKeys.base,
            queryFn: ({ signal }) => movieWatchlist.find({ signal }),
        }),
    details: (
        movieWatchlist: MovieWatchlistApiInterface,
        movieId: number | undefined,
    ) =>
        queryOptions({
            queryKey: MovieWatchlistKeys.entry(movieId),
            queryFn:
                movieId === undefined
                    ? skipToken
                    : async ({ signal }) => {
                          try {
                              return await movieWatchlist.findEntry(
                                  { movieId },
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
