import { skipToken, useQuery } from "@tanstack/react-query";

import { SEARCH_STALE_TIME } from "@/constants/query";
import { useFramerateServices } from "@/hooks";
import { useDebounce } from "@/hooks/useDebounce";

import { ShowKeys } from "./keys";

export const useSearchShows = (query: string) => {
    const { shows } = useFramerateServices();
    const searchQuery = useDebounce(query.trim(), 400);

    return useQuery({
        queryKey: ShowKeys.search(searchQuery),
        queryFn:
            searchQuery.length > 2
                ? ({ signal }) =>
                      shows.search({ query: searchQuery }, { signal })
                : skipToken,
        staleTime: SEARCH_STALE_TIME,
    });
};
