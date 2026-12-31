import {
    infiniteQueryOptions,
    queryOptions,
    skipToken,
} from "@tanstack/react-query";

import type {
    MovieReviewApiFindAllRequest,
    MovieReviewApiInterface,
} from "@/services";

import { MovieReviewKeys } from "./keys";

export const movieReviewQueries = {
    details: (
        movieReviews: MovieReviewApiInterface,
        reviewId: string | undefined,
    ) =>
        queryOptions({
            queryKey: MovieReviewKeys.details(reviewId),
            queryFn:
                reviewId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          movieReviews.findByReviewId({ reviewId }, { signal }),
        }),
    list: (
        movieReviews: MovieReviewApiInterface,
        params: Omit<MovieReviewApiFindAllRequest, "page">,
    ) =>
        infiniteQueryOptions({
            queryKey: MovieReviewKeys.list(params),
            queryFn: ({ pageParam, signal }) =>
                movieReviews.findAll(
                    { ...params, page: pageParam },
                    { signal },
                ),
            initialPageParam: 1,
            getNextPageParam: (lastPage, _, lastPageParam) => {
                if (lastPage?.length === 0) return;

                return lastPageParam + 1;
            },
        }),
    byMovie: (
        movieReviews: MovieReviewApiInterface,
        movieId: number | undefined,
    ) =>
        infiniteQueryOptions({
            queryKey: MovieReviewKeys.byMovie(movieId),
            queryFn:
                movieId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          movieReviews.findByMovieId({ movieId }, { signal }),
            initialPageParam: 1,
            getNextPageParam: (lastPage, _, lastPageParam) => {
                if (lastPage?.length === 0) return;

                return lastPageParam + 1;
            },
        }),
};
