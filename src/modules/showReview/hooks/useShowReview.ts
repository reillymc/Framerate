import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { ShowReview } from "../models";
import { ShowReviewKeys } from "./keys";
import { showReviewQueries } from "./queries";

export const useShowReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { showReviews } = useFramerateServices();

    return useQuery({
        ...showReviewQueries.details(showReviews, reviewId),
        placeholderData: (_) =>
            queryClient
                .getQueryData<ShowReview[]>(ShowReviewKeys.base)
                ?.find((showReview) => showReview.reviewId === reviewId),
    });
};
