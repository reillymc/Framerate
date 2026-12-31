import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { findCachedMovieSummary } from "../helpers/cachedMovie";
import { movieQueries } from "./queries";

export const useMovie = (id: number | undefined) => {
    const queryClient = useQueryClient();
    const { movies } = useFramerateServices();

    return useQuery({
        ...movieQueries.details(movies, id),
        placeholderData: (_previousData) =>
            findCachedMovieSummary(queryClient, id),
    });
};
