import { queryOptions, skipToken } from "@tanstack/react-query";

import { SEARCH_STALE_TIME } from "@/constants/query";
import type { ShowApiInterface } from "@/services";

import { ShowKeys } from "./keys";

export const showQueries = {
    details: (shows: ShowApiInterface, showId: number | undefined) =>
        queryOptions({
            queryKey: ShowKeys.details(showId),
            queryFn:
                showId === undefined
                    ? skipToken
                    : ({ signal }) => shows.details({ showId }, { signal }),
        }),
    popular: (shows: ShowApiInterface) =>
        queryOptions({
            queryKey: ShowKeys.popular(),
            queryFn: ({ signal }) => shows.popular({ signal }),
        }),
    search: (shows: ShowApiInterface, query: string) =>
        queryOptions({
            queryKey: ShowKeys.search(query),
            queryFn:
                query.length > 2
                    ? ({ signal }) => shows.search({ query }, { signal })
                    : skipToken,
            staleTime: SEARCH_STALE_TIME,
        }),
};
