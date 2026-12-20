import { useRecentSearches } from "@/hooks";
import { useSession } from "@/modules/auth";

export const useRecentMovieSearches = () => {
    const { userId } = useSession();

    const storageKey = userId ? `${userId}-show-searches` : undefined;

    return useRecentSearches(storageKey);
};
