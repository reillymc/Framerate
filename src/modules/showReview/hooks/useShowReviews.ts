import { skipToken, useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { ShowReviewKeys } from "./keys";

export const useShowReviews = (showId: number | undefined) => {
    const { showReviews } = useFramerateServices();

    return useInfiniteQuery({
        queryKey: ShowReviewKeys.byShow(showId),
        queryFn:
            showId === undefined
                ? skipToken
                : ({ signal }) =>
                      showReviews.findByShowId({ showId }, { signal }),
        initialPageParam: 1,
        getNextPageParam: (lastPage, _, lastPageParam) => {
            if (lastPage?.length === 0) return;

            return lastPageParam + 1;
        },
    });
};
