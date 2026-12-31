import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { MovieWatchlist } from "../models";
import { MovieWatchlistKeys } from "./keys";
import { movieWatchlistQueries } from "./queries";

export const useMovieWatchlistEntry = (movieId: number | undefined) => {
    const queryClient = useQueryClient();
    const { movieWatchlist } = useFramerateServices();

    return useQuery({
        ...movieWatchlistQueries.details(movieWatchlist, movieId),
        placeholderData: (_) =>
            queryClient
                .getQueryData<MovieWatchlist>(MovieWatchlistKeys.base)
                ?.entries?.find((d) => d.movieId === movieId),
    });
};
