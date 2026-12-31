import type { SeasonReviewApiFindByShowSeasonRequest } from "@/services";

const baseKey = "seasonReviews";

export const SeasonReviewMutationScope = { id: baseKey } as const;

export type SeasonReviewListKeyParams =
    Partial<SeasonReviewApiFindByShowSeasonRequest>;

export const SeasonReviewKeys = {
    base: [baseKey] as const,
    listBase: () => [baseKey, "infiniteList"] as const,
    list: (params: SeasonReviewListKeyParams) =>
        [baseKey, "infiniteList", params] as const,
    details: (reviewId: string | undefined) =>
        [baseKey, "details", reviewId] as const,
} as const;
