import { queryOptions, skipToken } from "@tanstack/react-query";

import type { SeasonApiInterface } from "@/services";

import { SeasonKeys } from "./keys";

export const seasonQueries = {
    details: (
        seasons: SeasonApiInterface,
        showId: number | undefined,
        seasonNumber: number | undefined,
    ) =>
        queryOptions({
            queryKey: SeasonKeys.details(showId, seasonNumber),
            queryFn:
                showId === undefined || seasonNumber === undefined
                    ? skipToken
                    : ({ signal }) =>
                          seasons.details({ showId, seasonNumber }, { signal }),
        }),
};
