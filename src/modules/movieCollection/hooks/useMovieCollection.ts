import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { MovieCollection } from "../models";
import { MovieCollectionKeys } from "./keys";
import { movieCollectionQueries } from "./queries";

export const useMovieCollection = (collectionId: string | undefined) => {
    const queryClient = useQueryClient();
    const { movieCollections } = useFramerateServices();

    return useQuery({
        ...movieCollectionQueries.details(movieCollections, collectionId),
        placeholderData: (_) =>
            queryClient
                .getQueryData<MovieCollection[]>(MovieCollectionKeys.base)
                ?.find((d) => d.collectionId === collectionId),
    });
};
