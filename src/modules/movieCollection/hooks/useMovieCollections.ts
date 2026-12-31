import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { movieCollectionQueries } from "./queries";

export const useMovieCollections = () => {
    const { movieCollections } = useFramerateServices();

    return useQuery(movieCollectionQueries.list(movieCollections));
};
