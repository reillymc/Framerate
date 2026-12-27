import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { MovieWatchlistKeys } from "./keys";

export const useMovieWatchlist = () => {
    const { movieWatchlist } = useFramerateServices();

    return useQuery({
        queryKey: MovieWatchlistKeys.base,
        queryFn: ({ signal }) => movieWatchlist.find({ signal }),
    });
};
