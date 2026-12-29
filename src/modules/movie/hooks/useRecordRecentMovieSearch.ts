import { useRecordRecentSearch } from "@/hooks";

import type { Movie } from "../models";
import { useRecentMovieSearches } from "./useRecentMovieSearches";

export const useRecordRecentMovieSearch = (
    movie: Movie | undefined,
    enabled: boolean,
) => {
    const { addSearch, isLoaded } = useRecentMovieSearches();
    useRecordRecentSearch(movie, addSearch, {
        enabled,
        isReady: isLoaded,
    });
};
