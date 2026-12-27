import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { ShowReview } from "../models";
import { ShowReviewKeys } from "./keys";

export const useShowReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { showReviews } = useFramerateServices();

    return useQuery({
        queryKey: ShowReviewKeys.details(reviewId),
        queryFn: reviewId
            ? ({ signal }) =>
                  showReviews.findByReviewId({ reviewId }, { signal })
            : skipToken,
        placeholderData: (_) =>
            queryClient
                .getQueryData<ShowReview[]>(ShowReviewKeys.base)
                ?.find((showReview) => showReview.reviewId === reviewId),
    });
};
