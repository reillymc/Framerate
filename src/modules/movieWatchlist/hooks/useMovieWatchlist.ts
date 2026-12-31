import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { movieWatchlistQueries } from "./queries";

export const useMovieWatchlist = () => {
    const { movieWatchlist } = useFramerateServices();

    return useQuery(movieWatchlistQueries.list(movieWatchlist));
};
