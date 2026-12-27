import { queryOptions, skipToken } from "@tanstack/react-query";

import type { MovieWatchlistApiInterface } from "@/services";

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
                    : ({ signal }) =>
                          movieWatchlist.findEntry({ movieId }, { signal }),
            retry: false,
            // Missing entries are a normal result.
            throwOnError: false,
        }),
};
