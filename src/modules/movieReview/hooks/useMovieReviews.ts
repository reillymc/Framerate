import { skipToken, useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { MovieReviewKeys } from "./keys";

export const useMovieReviews = (movieId: number | undefined) => {
    const { movieReviews } = useFramerateServices();

    return useInfiniteQuery({
        queryKey: MovieReviewKeys.byMovie(movieId),
        queryFn:
            movieId === undefined
                ? skipToken
                : ({ signal }) =>
                      movieReviews.findByMovieId({ movieId }, { signal }),
        initialPageParam: 1,
        getNextPageParam: (lastPage, _, lastPageParam) => {
            if (lastPage?.length === 0) return;

            return lastPageParam + 1;
        },
    });
};
