import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    DeleteResponse,
    MovieWatchlistApiDeleteEntryRequest,
} from "@/services";

import type { MovieWatchlist, MovieWatchlistEntry } from "../models";
import { MovieWatchlistKeys, MovieWatchlistMutationScope } from "./keys";

type Context = {
    previousWatchlist?: MovieWatchlist;
    previousEntry?: MovieWatchlistEntry;
};

export const useDeleteMovieWatchlistEntry = () => {
    const queryClient = useQueryClient();
    const { movieWatchlist } = useFramerateServices();

    return useMutation<
        DeleteResponse | null,
        unknown,
        MovieWatchlistApiDeleteEntryRequest,
        Context
    >({
        scope: MovieWatchlistMutationScope,
        mutationFn: (params) => movieWatchlist.deleteEntry(params),
        onMutate: async ({ movieId }) => {
            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: MovieWatchlistKeys.base,
                }),
                queryClient.cancelQueries({
                    queryKey: MovieWatchlistKeys.entry(movieId),
                }),
            ]);

            const previousWatchlist = queryClient.getQueryData<MovieWatchlist>(
                MovieWatchlistKeys.base,
            );
            const previousEntry = queryClient.getQueryData<MovieWatchlistEntry>(
                MovieWatchlistKeys.entry(movieId),
            );

            queryClient.setQueryData<MovieWatchlist>(
                MovieWatchlistKeys.base,
                (current) =>
                    current && {
                        ...current,
                        entries: current.entries?.filter(
                            (movie) => movie.movieId !== movieId,
                        ),
                    },
            );
            queryClient.setQueryData<MovieWatchlistEntry | null>(
                MovieWatchlistKeys.entry(movieId),
                null,
            );

            return { previousWatchlist, previousEntry };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!context) return;

            queryClient.setQueryData<MovieWatchlist>(
                MovieWatchlistKeys.base,
                context.previousWatchlist,
            );
            queryClient.setQueryData<MovieWatchlistEntry>(
                MovieWatchlistKeys.entry(params.movieId),
                context.previousEntry,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: MovieWatchlistKeys.base,
            }),
    });
};
