import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { movieQueries } from "./queries";

export const usePopularMovies = () => {
    const { movies } = useFramerateServices();

    return useQuery(movieQueries.popular(movies));
};
