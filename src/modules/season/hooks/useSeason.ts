import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { findCachedSeasonSummary } from "../helpers/cachedSeason";
import { SeasonKeys } from "./keys";

export const useSeason = (
    showId: number | undefined,
    seasonNumber: number | undefined,
) => {
    const queryClient = useQueryClient();
    const { seasons } = useFramerateServices();

    return useQuery({
        queryKey: SeasonKeys.details(showId, seasonNumber),
        queryFn:
            showId !== undefined && seasonNumber !== undefined
                ? ({ signal }) =>
                      seasons.details({ showId, seasonNumber }, { signal })
                : skipToken,
        placeholderData: (_previousData) =>
            findCachedSeasonSummary(queryClient, showId, seasonNumber),
    });
};
