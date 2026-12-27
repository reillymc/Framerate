import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { MovieReview } from "../models";
import { MovieReviewKeys } from "./keys";

export const useMovieReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { movieReviews } = useFramerateServices();

    return useQuery({
        queryKey: MovieReviewKeys.details(reviewId),
        queryFn: reviewId
            ? ({ signal }) =>
                  movieReviews.findByReviewId({ reviewId }, { signal })
            : skipToken,
        placeholderData: (_) =>
            queryClient
                .getQueryData<MovieReview[]>(MovieReviewKeys.base)
                ?.find((movieReview) => movieReview.reviewId === reviewId),
    });
};
