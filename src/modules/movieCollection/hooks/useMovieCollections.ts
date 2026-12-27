import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { MovieCollectionKeys } from "./keys";

export const useMovieCollections = () => {
    const { movieCollections } = useFramerateServices();

    return useQuery({
        queryKey: MovieCollectionKeys.base,
        queryFn: ({ signal }) => movieCollections.findAll({ signal }),
    });
};
