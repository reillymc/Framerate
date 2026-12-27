import { useRecentSearches } from "@/hooks";
import { useSession } from "@/modules/auth";

export const useRecentMovieSearches = () => {
    const { userId } = useSession();

    const storageKey = userId ? `${userId}-movie-searches` : undefined;

    return useRecentSearches(storageKey);
};
