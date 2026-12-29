import { useEffect, useRef } from "react";

interface RecordRecentSearchOptions {
    enabled: boolean;
    isReady: boolean;
}

export const useRecordRecentSearch = <T extends { id: number }>(
    item: T | undefined,
    addRecent: (item: T) => void,
    { enabled, isReady }: RecordRecentSearchOptions,
) => {
    const recordedId = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (!(enabled && isReady && item)) return;
        if (recordedId.current === item.id) return;
        recordedId.current = item.id;
        addRecent(item);
    }, [addRecent, enabled, isReady, item]);
};
