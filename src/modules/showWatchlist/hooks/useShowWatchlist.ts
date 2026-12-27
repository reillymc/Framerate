import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { showWatchlistQueries } from "./queries";

export const useShowWatchlist = () => {
    const { showWatchlist } = useFramerateServices();

    return useQuery(showWatchlistQueries.list(showWatchlist));
};
