import { useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { ShowReviewApiFindAllRequest } from "@/services";

import { ShowReviewKeys } from "./keys";

export const useShowsReviews = (
    params: Omit<ShowReviewApiFindAllRequest, "page"> = {},
) => {
    const { showReviews } = useFramerateServices();

    return useInfiniteQuery({
        queryKey: ShowReviewKeys.list(params),
        queryFn: ({ pageParam, signal }) =>
            showReviews.findAll({ ...params, page: pageParam }, { signal }),
        initialPageParam: 1,
        getNextPageParam: (lastPage, _, lastPageParam) => {
            if (lastPage?.length === 0) return;

            return lastPageParam + 1;
        },
    });
};
