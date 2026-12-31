import { useRecentSearches } from "@/hooks";
import { useSession } from "@/modules/auth";

import type { Show } from "../models";

export const useRecentShowSearches = () => {
    const { userId } = useSession();
    const storageKey = userId ? `${userId}-show-recent-searches` : undefined;
    const { recentSearches, deleteSearch, addSearch, isLoaded } =
        useRecentSearches<Show>(storageKey, (show) => show.id);

    const addRecentShow = (show: Show) =>
        addSearch({
            id: show.id,
            name: show.name,
            posterPath: show.posterPath,
            firstAirDate: show.firstAirDate,
        });

    return {
        recentSearches,
        deleteSearch,
        addSearch: addRecentShow,
        isLoaded,
    };
};
