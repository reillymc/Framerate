import { useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { showReviewQueries } from "./queries";

export const useShowReviews = (showId: number | undefined) => {
    const { showReviews } = useFramerateServices();

    return useInfiniteQuery(showReviewQueries.byShow(showReviews, showId));
};
