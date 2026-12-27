import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { MovieKeys } from "./keys";

export const usePopularMovies = () => {
    const { movies } = useFramerateServices();

    return useQuery({
        queryKey: MovieKeys.popular(),
        queryFn: ({ signal }) => movies.popular({ signal }),
    });
};
