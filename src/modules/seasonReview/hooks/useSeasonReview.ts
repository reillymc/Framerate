import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { SeasonReview } from "../models";
import { SeasonReviewKeys } from "./keys";

export const useSeasonReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { seasonReviews } = useFramerateServices();

    return useQuery({
        queryKey: SeasonReviewKeys.details(reviewId),
        queryFn: reviewId
            ? ({ signal }) =>
                  seasonReviews.findByReviewId({ reviewId }, { signal })
            : skipToken,
        placeholderData: (_) =>
            queryClient
                .getQueryData<SeasonReview[]>(SeasonReviewKeys.base)
                ?.find((seasonReview) => seasonReview.reviewId === reviewId),
    });
};
