import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { movieCollectionQueries } from "./queries";

export const useCollectionsForMovie = (movieId: number | undefined) => {
    const { movieCollections } = useFramerateServices();

    return useQuery(movieCollectionQueries.byMovie(movieCollections, movieId));
};
