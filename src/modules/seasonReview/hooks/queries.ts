import {
    infiniteQueryOptions,
    queryOptions,
    skipToken,
} from "@tanstack/react-query";

import type {
    SeasonReviewApiFindByShowSeasonRequest,
    SeasonReviewApiInterface,
} from "@/services";

import { SeasonReviewKeys } from "./keys";

export const seasonReviewQueries = {
    details: (
        seasonReviews: SeasonReviewApiInterface,
        reviewId: string | undefined,
    ) =>
        queryOptions({
            queryKey: SeasonReviewKeys.details(reviewId),
            queryFn:
                reviewId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          seasonReviews.findByReviewId(
                              { reviewId },
                              { signal },
                          ),
        }),
    list: (
        seasonReviews: SeasonReviewApiInterface,
        params: Partial<SeasonReviewApiFindByShowSeasonRequest>,
    ) => {
        const { seasonNumber, showId } = params;

        return infiniteQueryOptions({
            queryKey: SeasonReviewKeys.list(params),
            queryFn:
                showId === undefined || seasonNumber === undefined
                    ? skipToken
                    : ({ signal }) =>
                          seasonReviews.findByShowSeason(
                              { showId, seasonNumber },
                              { signal },
                          ),
            initialPageParam: 1,
            getNextPageParam: (lastPage, _, lastPageParam) => {
                if (lastPage?.length === 0) return;

                return lastPageParam + 1;
            },
        });
    },
};
