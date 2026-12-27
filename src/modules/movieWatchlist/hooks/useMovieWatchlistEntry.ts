import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { MovieWatchlist } from "../models";
import { MovieWatchlistKeys } from "./keys";

export const useMovieWatchlistEntry = (movieId: number | undefined) => {
    const queryClient = useQueryClient();
    const { movieWatchlist } = useFramerateServices();

    return useQuery({
        queryKey: MovieWatchlistKeys.entry(movieId),
        queryFn:
            movieId === undefined
                ? skipToken
                : ({ signal }) =>
                      movieWatchlist.findEntry({ movieId }, { signal }),
        placeholderData: (_) =>
            queryClient
                .getQueryData<MovieWatchlist>(MovieWatchlistKeys.base)
                ?.entries?.find((d) => d.movieId === movieId),
        retry: false,
    });
};
