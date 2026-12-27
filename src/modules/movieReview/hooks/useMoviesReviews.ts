import { useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { MovieReviewApiFindAllRequest } from "@/services";

import { MovieReviewKeys } from "./keys";

export const useMoviesReviews = (
    params: Omit<MovieReviewApiFindAllRequest, "page"> = {},
) => {
    const { movieReviews } = useFramerateServices();

    return useInfiniteQuery({
        queryKey: MovieReviewKeys.list(params),
        queryFn: ({ pageParam, signal }) =>
            movieReviews.findAll({ ...params, page: pageParam }, { signal }),
        initialPageParam: 1,
        getNextPageParam: (lastPage, _, lastPageParam) => {
            if (lastPage?.length === 0) return;

            return lastPageParam + 1;
        },
    });
};
