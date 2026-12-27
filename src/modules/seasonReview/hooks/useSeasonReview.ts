import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { SeasonReview } from "../models";
import { SeasonReviewKeys } from "./keys";
import { seasonReviewQueries } from "./queries";

export const useSeasonReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { seasonReviews } = useFramerateServices();

    return useQuery({
        ...seasonReviewQueries.details(seasonReviews, reviewId),
        placeholderData: (_) =>
            queryClient
                .getQueryData<SeasonReview[]>(SeasonReviewKeys.base)
                ?.find((seasonReview) => seasonReview.reviewId === reviewId),
    });
};
