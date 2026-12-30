import { useQuery, useQueryClient } from "@tanstack/react-query";

import { findCachedReview } from "@/helpers/cachedReview";
import { useFramerateServices } from "@/hooks";

import type { SeasonReview } from "../models";
import { SeasonReviewKeys } from "./keys";
import { seasonReviewQueries } from "./queries";

export const useSeasonReview = (reviewId: string | undefined) => {
    const queryClient = useQueryClient();
    const { seasonReviews } = useFramerateServices();

    return useQuery({
        ...seasonReviewQueries.details(seasonReviews, reviewId),
        placeholderData: () =>
            findCachedReview<SeasonReview>(
                queryClient,
                SeasonReviewKeys.listBase(),
                reviewId,
            ),
    });
};
