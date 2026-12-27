import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { ShowCollection } from "../models";
import { ShowCollectionKeys } from "./keys";

export const useShowCollection = (collectionId: string | undefined) => {
    const queryClient = useQueryClient();
    const { showCollections } = useFramerateServices();

    return useQuery({
        queryKey: ShowCollectionKeys.collection(collectionId),
        queryFn: collectionId
            ? ({ signal }) => showCollections.find({ collectionId }, { signal })
            : skipToken,
        placeholderData: (_) =>
            queryClient
                .getQueryData<ShowCollection[]>(ShowCollectionKeys.base)
                ?.find((d) => d.collectionId === collectionId),
    });
};
