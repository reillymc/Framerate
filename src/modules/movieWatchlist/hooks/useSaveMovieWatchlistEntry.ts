import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { Movie } from "@/modules/movie";
import { MovieKeys } from "@/modules/movie/hooks/keys";
import type { MovieWatchlistApiCreateEntryRequest } from "@/services";

import type { MovieWatchlist, MovieWatchlistEntry } from "../models";
import { MovieWatchlistKeys, MovieWatchlistMutationScope } from "./keys";

type Context = {
    previousWatchlist?: MovieWatchlist;
    previousEntry?: MovieWatchlistEntry;
};

type MovieWatchlistEntrySaveRequest =
    MovieWatchlistApiCreateEntryRequest["saveMovieWatchlistEntryRequest"];

export const useSaveMovieWatchlistEntry = () => {
    const queryClient = useQueryClient();
    const { movieWatchlist } = useFramerateServices();

    return useMutation<
        MovieWatchlistEntry | null,
        unknown,
        MovieWatchlistEntrySaveRequest,
        Context
    >({
        scope: MovieWatchlistMutationScope,
        mutationFn: (saveMovieWatchlistEntryRequest) =>
            movieWatchlist.createEntry({ saveMovieWatchlistEntryRequest }),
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

            let movieDetails = queryClient.getQueryData<Movie>(
                MovieKeys.details(movieId),
            );

            if (!movieDetails) {
                movieDetails = queryClient
                    .getQueryData<Movie[]>(MovieKeys.popular())
                    ?.find(({ id }) => id === movieId);
            }

            const newEntry = {
                ...movieDetails,
                movieId,
                updatedAt: new Date().toISOString(),
                title: movieDetails?.title ?? "Loading...",
            } satisfies MovieWatchlistEntry;

            queryClient.setQueryData<MovieWatchlist>(
                MovieWatchlistKeys.base,
                (current) =>
                    current && {
                        ...current,
                        entries: [
                            ...(current.entries ?? []).filter(
                                (entry) => entry.movieId !== movieId,
                            ),
                            newEntry,
                        ],
                    },
            );

            queryClient.setQueryData<MovieWatchlistEntry>(
                MovieWatchlistKeys.entry(movieId),
                newEntry,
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
