import { QueryClient } from "@tanstack/react-query";

import { findCachedMovieSummary } from "@/modules/movie/helpers/cachedMovie";
import { MovieKeys } from "@/modules/movie/hooks/keys";
import { MovieCollectionKeys } from "@/modules/movieCollection/hooks/keys";
import { MovieReviewKeys } from "@/modules/movieReview/hooks/keys";
import { MovieWatchlistKeys } from "@/modules/movieWatchlist/hooks/keys";
import { findCachedSeasonSummary } from "@/modules/season/helpers/cachedSeason";
import { findCachedShowSummary } from "@/modules/show/helpers/cachedShow";
import { ShowKeys } from "@/modules/show/hooks/keys";
import { ShowCollectionKeys } from "@/modules/showCollection/hooks/keys";
import { ShowReviewKeys } from "@/modules/showReview/hooks/keys";
import { ShowWatchlistKeys } from "@/modules/showWatchlist/hooks/keys";
import type {
    Movie,
    MovieCollection,
    MovieReviewResponse,
    MovieWatchlist,
    Show,
    ShowCollection,
    ShowReviewResponse,
    ShowWatchlist,
} from "@/services";

const createQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: {
                gcTime: Number.POSITIVE_INFINITY,
            },
        },
    });

const movie = (id: number, title = `Movie ${id}`): Movie => ({ id, title });
const show = (id: number, name = `Show ${id}`): Show => ({ id, name });

describe("cached media summary helpers", () => {
    describe("findCachedMovieSummary", () => {
        it("finds a movie in popular and search caches", () => {
            const queryClient = createQueryClient();
            queryClient.setQueryData<Movie[]>(MovieKeys.popular(), [movie(1)]);
            expect(findCachedMovieSummary(queryClient, 1)).toEqual(movie(1));

            queryClient.setQueryData<Movie[]>(MovieKeys.search("film"), [
                movie(2),
            ]);
            expect(findCachedMovieSummary(queryClient, 2)).toEqual(movie(2));
        });

        it("falls back to reviews, collections, and watchlist entries", () => {
            const queryClient = createQueryClient();

            const review: MovieReviewResponse = {
                movie: movie(3),
                reviewId: "review-3",
                userId: "user-1",
            };
            queryClient.setQueryData(MovieReviewKeys.list({ movieId: 3 }), {
                pages: [[review]],
                pageParams: [1],
            });
            expect(findCachedMovieSummary(queryClient, 3)?.title).toBe(
                "Movie 3",
            );

            const collection: MovieCollection = {
                collectionId: "collection-1",
                name: "Favourites",
                userId: "user-1",
                entries: [
                    {
                        collectionId: "collection-1",
                        movieId: 4,
                        title: "Collected Movie",
                        updatedAt: "2026-01-01",
                        userId: "user-1",
                    },
                ],
            };
            queryClient.setQueryData(
                MovieCollectionKeys.collection("collection-1"),
                collection,
            );
            expect(findCachedMovieSummary(queryClient, 4)).toMatchObject({
                id: 4,
                title: "Collected Movie",
            });

            const watchlist: MovieWatchlist = {
                name: "My watchlist",
                entries: [
                    {
                        movieId: 5,
                        title: "Watchlisted Movie",
                        posterPath: "/poster.jpg",
                        updatedAt: "2026-01-01",
                    },
                ],
            };
            queryClient.setQueryData(MovieWatchlistKeys.base, watchlist);
            expect(findCachedMovieSummary(queryClient, 5)).toMatchObject({
                id: 5,
                title: "Watchlisted Movie",
                posterPath: "/poster.jpg",
            });
        });

        it("returns undefined when no cached summary exists", () => {
            const queryClient = createQueryClient();
            expect(findCachedMovieSummary(queryClient, 99)).toBeUndefined();
            expect(
                findCachedMovieSummary(queryClient, undefined),
            ).toBeUndefined();
        });
    });

    describe("findCachedShowSummary", () => {
        it("finds a show in search and collection caches", () => {
            const queryClient = createQueryClient();
            queryClient.setQueryData<Show[]>(ShowKeys.search("show"), [
                show(1),
            ]);
            expect(findCachedShowSummary(queryClient, 1)).toEqual(show(1));

            const collection: ShowCollection = {
                collectionId: "collection-1",
                name: "Shows",
                userId: "user-1",
                entries: [
                    {
                        collectionId: "collection-1",
                        name: "Collected Show",
                        showId: 2,
                        updatedAt: "2026-01-01",
                        userId: "user-1",
                    },
                ],
            };
            queryClient.setQueryData(
                ShowCollectionKeys.collection("collection-1"),
                collection,
            );
            expect(findCachedShowSummary(queryClient, 2)).toMatchObject({
                id: 2,
                name: "Collected Show",
            });
        });

        it("falls back to reviews and watchlist entries", () => {
            const queryClient = createQueryClient();

            const review: ShowReviewResponse = {
                show: show(3),
                reviewId: "review-3",
                userId: "user-1",
            };
            queryClient.setQueryData(ShowReviewKeys.list({ showId: 3 }), {
                pages: [[review]],
                pageParams: [1],
            });
            expect(findCachedShowSummary(queryClient, 3)?.name).toBe("Show 3");

            const watchlist: ShowWatchlist = {
                name: "My watchlist",
                entries: [
                    {
                        name: "Watchlisted Show",
                        showId: 4,
                        updatedAt: "2026-01-01",
                    },
                ],
            };
            queryClient.setQueryData(ShowWatchlistKeys.base, watchlist);
            expect(findCachedShowSummary(queryClient, 4)).toMatchObject({
                id: 4,
                name: "Watchlisted Show",
            });
        });

        it("returns undefined when no cached summary exists", () => {
            const queryClient = createQueryClient();
            expect(findCachedShowSummary(queryClient, 99)).toBeUndefined();
            expect(
                findCachedShowSummary(queryClient, undefined),
            ).toBeUndefined();
        });
    });

    describe("findCachedSeasonSummary", () => {
        it("reads the season from the cached show detail", () => {
            const queryClient = createQueryClient();
            queryClient.setQueryData<Show>(ShowKeys.details(1), {
                id: 1,
                name: "Show 1",
                seasons: [
                    {
                        showId: 1,
                        seasonNumber: 2,
                        name: "Season 2",
                        posterPath: "/season-2.jpg",
                    },
                ],
            });

            expect(findCachedSeasonSummary(queryClient, 1, 2)).toMatchObject({
                showId: 1,
                seasonNumber: 2,
                name: "Season 2",
            });
            expect(findCachedSeasonSummary(queryClient, 1, 3)).toBeUndefined();
            expect(
                findCachedSeasonSummary(queryClient, undefined, 2),
            ).toBeUndefined();
        });
    });
});
