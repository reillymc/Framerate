import type { InfiniteData, QueryClient } from "@tanstack/react-query";

import { ShowCollectionKeys } from "@/modules/showCollection/hooks/keys";
import { ShowReviewKeys } from "@/modules/showReview/hooks/keys";
import { ShowWatchlistKeys } from "@/modules/showWatchlist/hooks/keys";
import type {
    Show,
    ShowCollection,
    ShowEntry,
    ShowReviewResponse,
    ShowWatchlist,
    ShowWatchlistEntry,
} from "@/services";

import { ShowKeys } from "../hooks/keys";

const fromEntry = (entry: ShowEntry | ShowWatchlistEntry): Show => ({
    id: entry.showId,
    name: entry.name,
    posterPath: entry.posterPath,
    firstAirDate: entry.firstAirDate,
    lastAirDate: entry.lastAirDate,
    nextAirDate: entry.nextAirDate,
    status: entry.status,
});

const findByShowId = (shows: Show[] | undefined, showId: number) =>
    shows?.find((show) => show.id === showId);

const fromListCaches = (
    queryClient: QueryClient,
    showId: number,
): Show | undefined => {
    const popularMatch = findByShowId(
        queryClient.getQueryData<Show[]>(ShowKeys.popular()),
        showId,
    );
    if (popularMatch) return popularMatch;

    for (const [, data] of queryClient.getQueriesData<Show[]>({
        queryKey: ShowKeys.searchBase(),
    })) {
        const match = findByShowId(data, showId);
        if (match) return match;
    }

    return undefined;
};

const fromReviewCaches = (
    queryClient: QueryClient,
    showId: number,
): Show | undefined => {
    for (const [, data] of queryClient.getQueriesData<
        InfiniteData<ShowReviewResponse[]>
    >({ queryKey: ShowReviewKeys.listBase() })) {
        for (const page of data?.pages ?? []) {
            const match = page?.find((review) => review.show?.id === showId);
            if (match?.show) return match.show;
        }
    }

    return undefined;
};

const fromCollectionCaches = (
    queryClient: QueryClient,
    showId: number,
): Show | undefined => {
    for (const [, data] of queryClient.getQueriesData<ShowCollection>({
        queryKey: ShowCollectionKeys.collectionBase(),
    })) {
        const entry = data?.entries?.find((item) => item.showId === showId);
        if (entry) return fromEntry(entry);
    }

    const collections =
        queryClient.getQueryData<ShowCollection[]>(ShowCollectionKeys.base) ??
        [];
    for (const collection of collections) {
        const entry = collection.entries?.find(
            (item) => item.showId === showId,
        );
        if (entry) return fromEntry(entry);
    }

    return undefined;
};

const fromWatchlistCache = (
    queryClient: QueryClient,
    showId: number,
): Show | undefined => {
    const watchlist = queryClient.getQueryData<ShowWatchlist>(
        ShowWatchlistKeys.base,
    );
    const entry = watchlist?.entries?.find((item) => item.showId === showId);

    return entry ? fromEntry(entry) : undefined;
};

/**
 * Finds the best cached representation of a show, used as placeholder data
 * while the full detail query loads.
 */
export const findCachedShowSummary = (
    queryClient: QueryClient,
    showId: number | undefined,
): Show | undefined => {
    if (showId === undefined) return undefined;

    return (
        fromListCaches(queryClient, showId) ??
        fromReviewCaches(queryClient, showId) ??
        fromCollectionCaches(queryClient, showId) ??
        fromWatchlistCache(queryClient, showId)
    );
};
