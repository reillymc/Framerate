import { skipToken, useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { MovieCollectionKeys } from "./keys";

export const useCollectionsForMovie = (movieId: number | undefined) => {
    const { movieCollections } = useFramerateServices();

    return useQuery({
        queryKey: MovieCollectionKeys.byMovie(movieId),
        queryFn:
            movieId === undefined
                ? skipToken
                : ({ signal }) =>
                      movieCollections.findByMovie({ movieId }, { signal }),
    });
};
