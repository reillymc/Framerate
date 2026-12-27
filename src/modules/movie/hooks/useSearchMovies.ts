import { skipToken, useQuery } from "@tanstack/react-query";

import { SEARCH_STALE_TIME } from "@/constants/query";
import { useFramerateServices } from "@/hooks";
import { useDebounce } from "@/hooks/useDebounce";

import { MovieKeys } from "./keys";

export const useSearchMovies = (query: string) => {
    const { movies } = useFramerateServices();
    const searchQuery = useDebounce(query.trim(), 400);

    return useQuery({
        queryKey: MovieKeys.search(searchQuery),
        queryFn:
            searchQuery.length > 2
                ? ({ signal }) =>
                      movies.search({ query: searchQuery }, { signal })
                : skipToken,
        staleTime: SEARCH_STALE_TIME,
    });
};
