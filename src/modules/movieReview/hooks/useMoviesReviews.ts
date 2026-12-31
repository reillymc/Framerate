import { useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { MovieReviewApiFindAllRequest } from "@/services";

import { movieReviewQueries } from "./queries";

export const useMoviesReviews = (
    params: Omit<MovieReviewApiFindAllRequest, "page"> = {},
) => {
    const { movieReviews } = useFramerateServices();

    return useInfiniteQuery(movieReviewQueries.list(movieReviews, params));
};
