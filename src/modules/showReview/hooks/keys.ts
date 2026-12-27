import type { ShowReviewApiFindAllRequest } from "@/services";

const baseKey = "showReviews";

export const ShowReviewMutationScope = { id: baseKey } as const;

export type ShowReviewListKeyParams = Omit<ShowReviewApiFindAllRequest, "page">;

export const ShowReviewKeys = {
    base: [baseKey] as const,
    listBase: () => [baseKey, "infiniteList"] as const,
    list: (params: ShowReviewListKeyParams) =>
        [baseKey, "infiniteList", "list", params] as const,
    byShow: (showId: number | undefined) =>
        [baseKey, "infiniteList", "byShow", showId] as const,
    details: (reviewId: string | undefined) =>
        [baseKey, "details", reviewId] as const,
} as const;
