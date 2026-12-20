import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useDebounce } from "@/hooks/useDebounce";

import { MovieKeys } from "./keys";

export const useSearchMovies = (query: string) => {
    const { movies } = useFramerateServices();
    const searchQuery = useDebounce(query.trim(), 400);

    return useQuery({
        queryKey: MovieKeys.search(searchQuery),
        enabled: !!movies && searchQuery.length > 2,
        queryFn: ({ signal }) =>
            // biome-ignore lint/style/noNonNullAssertion: movies is guaranteed by the enabled flag
            movies!.search({ query: searchQuery }, { signal }),
    });
};
