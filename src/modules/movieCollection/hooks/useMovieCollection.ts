import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { MovieCollection } from "../models";
import { MovieCollectionKeys } from "./keys";

export const useMovieCollection = (collectionId: string | undefined) => {
    const queryClient = useQueryClient();
    const { movieCollections } = useFramerateServices();

    return useQuery({
        queryKey: MovieCollectionKeys.collection(collectionId),
        queryFn: collectionId
            ? ({ signal }) =>
                  movieCollections.find({ collectionId }, { signal })
            : skipToken,
        placeholderData: (_) =>
            queryClient
                .getQueryData<MovieCollection[]>(MovieCollectionKeys.base)
                ?.find((d) => d.collectionId === collectionId),
    });
};
