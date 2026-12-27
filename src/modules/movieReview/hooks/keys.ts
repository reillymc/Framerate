import type { MovieReviewApiFindAllRequest } from "@/services";

const baseKey = "movieReviews";

export const MovieReviewMutationScope = { id: baseKey } as const;

export type MovieReviewListKeyParams = Omit<
    MovieReviewApiFindAllRequest,
    "page"
>;

export const MovieReviewKeys = {
    base: [baseKey] as const,
    listBase: () => [baseKey, "infiniteList"] as const,
    list: (params: MovieReviewListKeyParams) =>
        [baseKey, "infiniteList", "list", params] as const,
    byMovie: (movieId: number | undefined) =>
        [baseKey, "infiniteList", "byMovie", movieId] as const,
    details: (reviewId: string | undefined) =>
        [baseKey, "details", reviewId] as const,
} as const;
