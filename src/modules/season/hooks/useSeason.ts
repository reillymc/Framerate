import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { findCachedSeasonSummary } from "../helpers/cachedSeason";
import { seasonQueries } from "./queries";

export const useSeason = (
    showId: number | undefined,
    seasonNumber: number | undefined,
) => {
    const queryClient = useQueryClient();
    const { seasons } = useFramerateServices();

    return useQuery({
        ...seasonQueries.details(seasons, showId, seasonNumber),
        placeholderData: (_previousData) =>
            findCachedSeasonSummary(queryClient, showId, seasonNumber),
    });
};
