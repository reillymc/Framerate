import { useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { movieReviewQueries } from "./queries";

export const useMovieReviews = (movieId: number | undefined) => {
    const { movieReviews } = useFramerateServices();

    return useInfiniteQuery(movieReviewQueries.byMovie(movieReviews, movieId));
};
