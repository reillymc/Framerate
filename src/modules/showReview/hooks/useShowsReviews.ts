import { useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { ShowReviewApiFindAllRequest } from "@/services";

import { showReviewQueries } from "./queries";

export const useShowsReviews = (
    params: Omit<ShowReviewApiFindAllRequest, "page"> = {},
) => {
    const { showReviews } = useFramerateServices();

    return useInfiniteQuery(showReviewQueries.list(showReviews, params));
};
