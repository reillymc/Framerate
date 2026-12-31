import type { InfiniteData, QueryClient } from "@tanstack/react-query";

import { MovieCollectionKeys } from "@/modules/movieCollection/hooks/keys";
import { MovieReviewKeys } from "@/modules/movieReview/hooks/keys";
import { MovieWatchlistKeys } from "@/modules/movieWatchlist/hooks/keys";
import type {
    Movie,
    MovieCollection,
    MovieEntry,
    MovieReviewResponse,
    MovieWatchlist,
    MovieWatchlistEntry,
} from "@/services";

import { MovieKeys } from "../hooks/keys";

const fromEntry = (entry: MovieEntry | MovieWatchlistEntry): Movie => ({
    id: entry.movieId,
    title: entry.title,
    posterPath: entry.posterPath,
    releaseDate: entry.releaseDate,
    imdbId: entry.imdbId,
    status: entry.status,
});

const findByMovieId = (movies: Movie[] | undefined, movieId: number) =>
    movies?.find((movie) => movie.id === movieId);

const fromListCaches = (
    queryClient: QueryClient,
    movieId: number,
): Movie | undefined => {
    const popularMatch = findByMovieId(
        queryClient.getQueryData<Movie[]>(MovieKeys.popular()),
        movieId,
    );
    if (popularMatch) return popularMatch;

    for (const [, data] of queryClient.getQueriesData<Movie[]>({
        queryKey: MovieKeys.searchBase(),
    })) {
        const match = findByMovieId(data, movieId);
        if (match) return match;
    }

    return undefined;
};

const fromReviewCaches = (
    queryClient: QueryClient,
    movieId: number,
): Movie | undefined => {
    for (const [, data] of queryClient.getQueriesData<
        InfiniteData<MovieReviewResponse[]>
    >({ queryKey: MovieReviewKeys.listBase() })) {
        for (const page of data?.pages ?? []) {
            const match = page?.find((review) => review.movie?.id === movieId);
            if (match?.movie) return match.movie;
        }
    }

    return undefined;
};

const fromCollectionCaches = (
    queryClient: QueryClient,
    movieId: number,
): Movie | undefined => {
    for (const [, data] of queryClient.getQueriesData<MovieCollection>({
        queryKey: MovieCollectionKeys.collectionBase(),
    })) {
        const entry = data?.entries?.find((item) => item.movieId === movieId);
        if (entry) return fromEntry(entry);
    }

    const collections =
        queryClient.getQueryData<MovieCollection[]>(MovieCollectionKeys.base) ??
        [];
    for (const collection of collections) {
        const entry = collection.entries?.find(
            (item) => item.movieId === movieId,
        );
        if (entry) return fromEntry(entry);
    }

    return undefined;
};

const fromWatchlistCache = (
    queryClient: QueryClient,
    movieId: number,
): Movie | undefined => {
    const watchlist = queryClient.getQueryData<MovieWatchlist>(
        MovieWatchlistKeys.base,
    );
    const entry = watchlist?.entries?.find((item) => item.movieId === movieId);

    return entry ? fromEntry(entry) : undefined;
};

/**
 * Finds the best cached representation of a movie, used as placeholder data
 * while the full detail query loads.
 */
export const findCachedMovieSummary = (
    queryClient: QueryClient,
    movieId: number | undefined,
): Movie | undefined => {
    if (movieId === undefined) return undefined;

    return (
        fromListCaches(queryClient, movieId) ??
        fromReviewCaches(queryClient, movieId) ??
        fromCollectionCaches(queryClient, movieId) ??
        fromWatchlistCache(queryClient, movieId)
    );
};
