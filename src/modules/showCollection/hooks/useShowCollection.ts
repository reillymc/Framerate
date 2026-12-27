import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { ShowCollection } from "../models";
import { ShowCollectionKeys } from "./keys";
import { showCollectionQueries } from "./queries";

export const useShowCollection = (collectionId: string | undefined) => {
    const queryClient = useQueryClient();
    const { showCollections } = useFramerateServices();

    return useQuery({
        ...showCollectionQueries.details(showCollections, collectionId),
        placeholderData: (_) =>
            queryClient
                .getQueryData<ShowCollection[]>(ShowCollectionKeys.base)
                ?.find((d) => d.collectionId === collectionId),
    });
};
