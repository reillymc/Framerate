import { useQuery, useQueryClient } from "@tanstack/react-query";

import { findCachedReview } from "@/helpers/cachedReview";
import { useFramerateServices } from "@/hooks";

import type { MovieReview } from "../models";
import { MovieReviewKeys } from "./keys";
import { movieReviewQueries } from "./queries";

export const useMovieReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { movieReviews } = useFramerateServices();

    return useQuery({
        ...movieReviewQueries.details(movieReviews, reviewId),
        placeholderData: () =>
            findCachedReview<MovieReview>(
                queryClient,
                MovieReviewKeys.listBase(),
                reviewId,
            ),
    });
};
