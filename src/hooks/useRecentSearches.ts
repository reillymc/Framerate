import { useCallback, useEffect, useSyncExternalStore } from "react";

import {
    addRecentSearch,
    getRecentSearchesSnapshot,
    loadRecentSearches,
    removeRecentSearch,
    subscribeToRecentSearches,
} from "@/services/recentSearchesStore";

export const useRecentSearches = <T>(
    key: string | undefined,
    getItemKey: (item: T) => string | number,
) => {
    const subscribe = useCallback(
        (listener: () => void) =>
            key ? subscribeToRecentSearches(key, listener) : () => undefined,
        [key],
    );
    const getSnapshot = useCallback(
        () => getRecentSearchesSnapshot(key ?? ""),
        [key],
    );
    const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

    useEffect(() => {
        if (!key) return;
        void loadRecentSearches(key);
    }, [key]);

    const deleteSearch = useCallback(
        (index: number) => {
            if (!key) return;
            removeRecentSearch(key, index);
        },
        [key],
    );

    const addSearch = useCallback(
        (search: T) => {
            if (!key) return;
            addRecentSearch(key, search, getItemKey);
        },
        [getItemKey, key],
    );

    return {
        recentSearches: snapshot.items as T[],
        deleteSearch,
        addSearch,
        isLoaded: snapshot.isLoaded,
    };
};
