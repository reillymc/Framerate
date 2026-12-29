import { useRecentSearches } from "@/hooks";
import { useSession } from "@/modules/auth";

import type { Movie } from "../models";

export const useRecentMovieSearches = () => {
    const { userId } = useSession();
    const storageKey = userId ? `${userId}-movie-recent-searches` : undefined;
    const { recentSearches, deleteSearch, addSearch, isLoaded } =
        useRecentSearches<Movie>(storageKey, (movie) => movie.id);

    const addRecentMovie = (movie: Movie) =>
        addSearch({
            id: movie.id,
            title: movie.title,
            posterPath: movie.posterPath,
            releaseDate: movie.releaseDate,
        });

    return {
        recentSearches,
        deleteSearch,
        addSearch: addRecentMovie,
        isLoaded,
    };
};
