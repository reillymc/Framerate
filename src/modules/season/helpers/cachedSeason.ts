import type { QueryClient } from "@tanstack/react-query";

import { ShowKeys } from "@/modules/show/hooks/keys";
import type { Season, Show } from "@/services";

/**
 * Builds a season placeholder from the cached show detail so season title and
 * poster render immediately when navigating from a show.
 */
export const findCachedSeasonSummary = (
    queryClient: QueryClient,
    showId: number | undefined,
    seasonNumber: number | undefined,
): Season | undefined => {
    if (showId === undefined || seasonNumber === undefined) return undefined;

    const show = queryClient.getQueryData<Show>(ShowKeys.details(showId));

    return show?.seasons?.find(
        (season) => season.seasonNumber === seasonNumber,
    );
};
