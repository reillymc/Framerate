import type { InfiniteData, QueryClient } from "@tanstack/react-query";

/**
 * Finds a cached review across all infinite-list queries sharing a list base
 * key, used as placeholder data while the review detail query loads.
 */
export const findCachedReview = <T extends { reviewId: string }>(
    queryClient: QueryClient,
    listBaseKey: readonly unknown[],
    reviewId: string | undefined,
): T | undefined => {
    if (reviewId === undefined) return undefined;

    for (const [, data] of queryClient.getQueriesData<InfiniteData<T[]>>({
        queryKey: listBaseKey,
    })) {
        for (const page of data?.pages ?? []) {
            const match = page?.find((review) => review.reviewId === reviewId);
            if (match) return match;
        }
    }

    return undefined;
};
