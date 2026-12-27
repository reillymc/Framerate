import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useDebounce } from "@/hooks/useDebounce";

import { movieQueries } from "./queries";

export const useSearchMovies = (query: string) => {
    const { movies } = useFramerateServices();
    const searchQuery = useDebounce(query.trim(), 400);

    return useQuery(movieQueries.search(movies, searchQuery));
};
