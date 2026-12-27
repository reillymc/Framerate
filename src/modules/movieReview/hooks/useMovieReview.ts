import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { MovieReview } from "../models";
import { MovieReviewKeys } from "./keys";
import { movieReviewQueries } from "./queries";

export const useMovieReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { movieReviews } = useFramerateServices();

    return useQuery({
        ...movieReviewQueries.details(movieReviews, reviewId),
        placeholderData: (_) =>
            queryClient
                .getQueryData<MovieReview[]>(MovieReviewKeys.base)
                ?.find((movieReview) => movieReview.reviewId === reviewId),
    });
};
