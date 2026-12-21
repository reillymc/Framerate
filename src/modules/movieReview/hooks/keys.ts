const baseKey = "movieReviews";
export const MovieReviewKeys = {
    base: [baseKey],
    listBase: () => [baseKey, "infiniteList"],
    list: (params: unknown) => [baseKey, "infiniteList", params],
    details: (reviewId: string | undefined) => [baseKey, "details", reviewId],
};
