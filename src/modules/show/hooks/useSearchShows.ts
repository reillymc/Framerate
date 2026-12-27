import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useDebounce } from "@/hooks/useDebounce";

import { showQueries } from "./queries";

export const useSearchShows = (query: string) => {
    const { shows } = useFramerateServices();
    const searchQuery = useDebounce(query.trim(), 400);

    return useQuery(showQueries.search(shows, searchQuery));
};
