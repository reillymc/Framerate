import { queryOptions, skipToken } from "@tanstack/react-query";

import type { MovieCollectionApiInterface } from "@/services";

import { MovieCollectionKeys } from "./keys";

export const movieCollectionQueries = {
    list: (movieCollections: MovieCollectionApiInterface) =>
        queryOptions({
            queryKey: MovieCollectionKeys.base,
            queryFn: ({ signal }) => movieCollections.findAll({ signal }),
        }),
    details: (
        movieCollections: MovieCollectionApiInterface,
        collectionId: string | undefined,
    ) =>
        queryOptions({
            queryKey: MovieCollectionKeys.collection(collectionId),
            queryFn:
                collectionId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          movieCollections.find({ collectionId }, { signal }),
        }),
    byMovie: (
        movieCollections: MovieCollectionApiInterface,
        movieId: number | undefined,
    ) =>
        queryOptions({
            queryKey: MovieCollectionKeys.byMovie(movieId),
            queryFn:
                movieId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          movieCollections.findByMovie({ movieId }, { signal }),
        }),
};
