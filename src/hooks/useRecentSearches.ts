import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type RecentSearch = {
    searchValue: string;
};

export const useRecentSearches = (key: string | undefined) => {
    const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        if (!key) {
            setLoaded(true);
            return;
        }

        let cancelled = false;
        setLoaded(false);

        AsyncStorage.getItem(key)
            .then((searches) => {
                if (cancelled || !searches) return;
                try {
                    const parsed = JSON.parse(searches) as RecentSearch[];
                    if (Array.isArray(parsed)) setRecentSearches(parsed);
                } catch (error) {
                    console.warn("Unable to read recent searches:", error);
                }
            })
            .catch((error) => {
                console.warn("Unable to load recent searches:", error);
            })
            .finally(() => {
                if (!cancelled) setLoaded(true);
            });

        return () => {
            cancelled = true;
        };
    }, [key]);

    useEffect(() => {
        if (!(key && loaded)) return;

        AsyncStorage.setItem(key, JSON.stringify(recentSearches)).catch(
            (error) => {
                console.warn("Unable to save recent searches:", error);
            },
        );
    }, [recentSearches, key, loaded]);

    const deleteSearch = useCallback((index: number) => {
        setRecentSearches((prev) => [...(prev ?? [])].toSpliced(index, 1));
    }, []);

    const addSearch = useCallback(
        (search: RecentSearch) =>
            setRecentSearches((prev) =>
                [
                    search,
                    ...(prev ?? []).filter(
                        ({ searchValue }) => searchValue !== search.searchValue,
                    ),
                ].slice(0, 5),
            ),
        [],
    );

    return { recentSearches, deleteSearch, addSearch };
};
