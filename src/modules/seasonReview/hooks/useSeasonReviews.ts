import { skipToken, useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { SeasonReviewApiFindByShowSeasonRequest } from "@/services";

import { SeasonReviewKeys } from "./keys";

export const useSeasonReviews = ({
    seasonNumber,
    showId,
}: Partial<SeasonReviewApiFindByShowSeasonRequest>) => {
    const { seasonReviews } = useFramerateServices();

    return useInfiniteQuery({
        queryKey: SeasonReviewKeys.list({ showId, seasonNumber }),
        queryFn:
            showId !== undefined && seasonNumber !== undefined
                ? ({ signal }) =>
                      seasonReviews.findByShowSeason(
                          { showId, seasonNumber },
                          { signal },
                      )
                : skipToken,
        initialPageParam: 1,
        getNextPageParam: (lastPage, _, lastPageParam) => {
            if (lastPage?.length === 0) return;

            return lastPageParam + 1;
        },
    });
};
