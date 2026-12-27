import {
    infiniteQueryOptions,
    queryOptions,
    skipToken,
} from "@tanstack/react-query";

import type {
    ShowReviewApiFindAllRequest,
    ShowReviewApiInterface,
} from "@/services";

import { ShowReviewKeys } from "./keys";

export const showReviewQueries = {
    details: (
        showReviews: ShowReviewApiInterface,
        reviewId: string | undefined,
    ) =>
        queryOptions({
            queryKey: ShowReviewKeys.details(reviewId),
            queryFn:
                reviewId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          showReviews.findByReviewId({ reviewId }, { signal }),
        }),
    list: (
        showReviews: ShowReviewApiInterface,
        params: Omit<ShowReviewApiFindAllRequest, "page">,
    ) =>
        infiniteQueryOptions({
            queryKey: ShowReviewKeys.list(params),
            queryFn: ({ pageParam, signal }) =>
                showReviews.findAll({ ...params, page: pageParam }, { signal }),
            initialPageParam: 1,
            getNextPageParam: (lastPage, _, lastPageParam) => {
                if (lastPage?.length === 0) return;

                return lastPageParam + 1;
            },
        }),
    byShow: (showReviews: ShowReviewApiInterface, showId: number | undefined) =>
        infiniteQueryOptions({
            queryKey: ShowReviewKeys.byShow(showId),
            queryFn:
                showId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          showReviews.findByShowId({ showId }, { signal }),
            initialPageParam: 1,
            getNextPageParam: (lastPage, _, lastPageParam) => {
                if (lastPage?.length === 0) return;

                return lastPageParam + 1;
            },
        }),
};
