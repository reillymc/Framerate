import { queryOptions, skipToken } from "@tanstack/react-query";

import { SEARCH_STALE_TIME } from "@/constants/query";
import type { MovieApiInterface } from "@/services";

import { MovieKeys } from "./keys";

export const movieQueries = {
    details: (movies: MovieApiInterface, movieId: number | undefined) =>
        queryOptions({
            queryKey: MovieKeys.details(movieId),
            queryFn:
                movieId === undefined
                    ? skipToken
                    : ({ signal }) => movies.details({ movieId }, { signal }),
        }),
    popular: (movies: MovieApiInterface) =>
        queryOptions({
            queryKey: MovieKeys.popular(),
            queryFn: ({ signal }) => movies.popular({ signal }),
        }),
    search: (movies: MovieApiInterface, query: string) =>
        queryOptions({
            queryKey: MovieKeys.search(query),
            queryFn:
                query.length > 2
                    ? ({ signal }) => movies.search({ query }, { signal })
                    : skipToken,
            staleTime: SEARCH_STALE_TIME,
        }),
};
