import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { findCachedMovieSummary } from "../helpers/cachedMovie";
import { MovieKeys } from "./keys";

export const useMovie = (id: number | undefined) => {
    const queryClient = useQueryClient();
    const { movies } = useFramerateServices();

    return useQuery({
        queryKey: MovieKeys.details(id),
        queryFn:
            id === undefined
                ? skipToken
                : ({ signal }) => movies.details({ movieId: id }, { signal }),
        placeholderData: (_previousData) =>
            findCachedMovieSummary(queryClient, id),
    });
};
