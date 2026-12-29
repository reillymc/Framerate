import { useRecordRecentSearch } from "@/hooks";

import type { Show } from "../models";
import { useRecentShowSearches } from "./useRecentShowSearches";

export const useRecordRecentShowSearch = (
    show: Show | undefined,
    enabled: boolean,
) => {
    const { addSearch, isLoaded } = useRecentShowSearches();
    useRecordRecentSearch(show, addSearch, {
        enabled,
        isReady: isLoaded,
    });
};
