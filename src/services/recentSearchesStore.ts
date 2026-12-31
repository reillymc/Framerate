import AsyncStorage from "@react-native-async-storage/async-storage";

interface RecentSearchesSnapshot {
    isLoaded: boolean;
    items: unknown[];
}

interface RecentSearchesEntry {
    isLoading: boolean;
    isLoaded: boolean;
    items: unknown[];
    listeners: Set<() => void>;
    snapshot: RecentSearchesSnapshot;
    version: number;
}

const EMPTY_SNAPSHOT: RecentSearchesSnapshot = {
    isLoaded: true,
    items: [],
};

const entries = new Map<string, RecentSearchesEntry>();

const createEntry = (): RecentSearchesEntry => {
    const items: unknown[] = [];

    return {
        isLoading: false,
        isLoaded: false,
        items,
        listeners: new Set(),
        snapshot: { isLoaded: false, items },
        version: 0,
    };
};

const getEntry = (key: string) => {
    let entry = entries.get(key);
    if (!entry) {
        entry = createEntry();
        entries.set(key, entry);
    }
    return entry;
};

const emit = (entry: RecentSearchesEntry) => {
    for (const listener of entry.listeners) {
        listener();
    }
};

const updateSnapshot = (entry: RecentSearchesEntry) => {
    entry.snapshot = {
        isLoaded: entry.isLoaded,
        items: entry.items,
    };
    emit(entry);
};

const persist = (key: string, items: unknown[]) => {
    AsyncStorage.setItem(key, JSON.stringify(items)).catch((error) => {
        console.warn("Unable to save recent searches:", error);
    });
};

export const subscribeToRecentSearches = (
    key: string,
    listener: () => void,
) => {
    const entry = getEntry(key);
    entry.listeners.add(listener);

    return () => {
        entry.listeners.delete(listener);
    };
};

export const getRecentSearchesSnapshot = (
    key: string,
): RecentSearchesSnapshot => {
    if (!key) return EMPTY_SNAPSHOT;
    return getEntry(key).snapshot;
};

export const loadRecentSearches = async (key: string) => {
    const entry = getEntry(key);
    if (entry.isLoaded || entry.isLoading) return;

    entry.isLoading = true;
    const version = entry.version;

    try {
        const searches = await AsyncStorage.getItem(key);
        if (searches) {
            const parsed = JSON.parse(searches) as unknown;
            if (Array.isArray(parsed) && entry.version === version) {
                entry.items = parsed;
            }
        }
    } catch (error) {
        console.warn("Unable to load recent searches:", error);
    } finally {
        entry.isLoading = false;
        entry.isLoaded = true;
        updateSnapshot(entry);
    }
};

export const addRecentSearch = <T>(
    key: string,
    item: T,
    getItemKey: (item: T) => string | number,
) => {
    const entry = getEntry(key);
    const currentItems = entry.items as T[];
    const itemKey = getItemKey(item);
    const items = [
        item,
        ...currentItems.filter((existing) => getItemKey(existing) !== itemKey),
    ].slice(0, 10);

    entry.items = items;
    entry.isLoaded = true;
    entry.version += 1;
    updateSnapshot(entry);
    persist(key, entry.items);
};

export const removeRecentSearch = (key: string, index: number) => {
    const entry = getEntry(key);
    if (index < 0 || index >= entry.items.length) return;

    entry.items = [...entry.items].toSpliced(index, 1);
    entry.version += 1;
    updateSnapshot(entry);
    persist(key, entry.items);
};
