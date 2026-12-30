import { QueryClient } from "@tanstack/react-query";

import { findCachedReview } from "@/helpers/cachedReview";
import { MovieReviewKeys } from "@/modules/movieReview/hooks/keys";
import { SeasonReviewKeys } from "@/modules/seasonReview/hooks/keys";
import { ShowReviewKeys } from "@/modules/showReview/hooks/keys";
import type {
    MovieReviewResponse,
    SeasonReviewResponse,
    ShowReviewResponse,
} from "@/services";

const createQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: {
                gcTime: Number.POSITIVE_INFINITY,
            },
        },
    });

const movieReview = (reviewId: string): MovieReviewResponse => ({
    movie: { id: 1, title: "Movie" },
    reviewId,
    userId: "user-1",
});

const showReview = (reviewId: string): ShowReviewResponse => ({
    show: { id: 1, name: "Show" },
    reviewId,
    userId: "user-1",
});

const seasonReview = (reviewId: string): SeasonReviewResponse => ({
    season: { showId: 1, seasonNumber: 1 },
    reviewId,
    userId: "user-1",
});

describe("findCachedReview", () => {
    it("finds a movie review across list and by-movie caches", () => {
        const queryClient = createQueryClient();
        queryClient.setQueryData(MovieReviewKeys.list({}), {
            pages: [[movieReview("review-1")]],
            pageParams: [1],
        });
        queryClient.setQueryData(MovieReviewKeys.byMovie(1), {
            pages: [
                [movieReview("review-2"), movieReview("review-3")],
                [movieReview("review-4")],
            ],
            pageParams: [1, 2],
        });

        expect(
            findCachedReview<MovieReviewResponse>(
                queryClient,
                MovieReviewKeys.listBase(),
                "review-1",
            )?.reviewId,
        ).toBe("review-1");
        expect(
            findCachedReview<MovieReviewResponse>(
                queryClient,
                MovieReviewKeys.listBase(),
                "review-4",
            )?.reviewId,
        ).toBe("review-4");
    });

    it("finds show and season reviews in their list caches", () => {
        const queryClient = createQueryClient();
        queryClient.setQueryData(ShowReviewKeys.byShow(1), {
            pages: [[showReview("show-review")]],
            pageParams: [1],
        });
        queryClient.setQueryData(
            SeasonReviewKeys.list({ showId: 1, seasonNumber: 2 }),
            {
                pages: [[seasonReview("season-review")]],
                pageParams: [1],
            },
        );

        expect(
            findCachedReview<ShowReviewResponse>(
                queryClient,
                ShowReviewKeys.listBase(),
                "show-review",
            )?.reviewId,
        ).toBe("show-review");
        expect(
            findCachedReview<SeasonReviewResponse>(
                queryClient,
                SeasonReviewKeys.listBase(),
                "season-review",
            )?.reviewId,
        ).toBe("season-review");
    });

    it("returns undefined when no cached review matches", () => {
        const queryClient = createQueryClient();
        queryClient.setQueryData(MovieReviewKeys.list({}), {
            pages: [[movieReview("review-1")]],
            pageParams: [1],
        });

        expect(
            findCachedReview(
                queryClient,
                MovieReviewKeys.listBase(),
                "missing",
            ),
        ).toBeUndefined();
        expect(
            findCachedReview(
                queryClient,
                MovieReviewKeys.listBase(),
                undefined,
            ),
        ).toBeUndefined();
    });
});
