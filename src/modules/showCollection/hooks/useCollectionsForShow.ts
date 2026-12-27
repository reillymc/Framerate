import { skipToken, useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { ShowCollectionKeys } from "./keys";

export const useCollectionsForShow = (showId: number | undefined) => {
    const { showCollections } = useFramerateServices();

    return useQuery({
        queryKey: ShowCollectionKeys.byShow(showId),
        queryFn:
            showId === undefined
                ? skipToken
                : ({ signal }) =>
                      showCollections.findByShow({ showId }, { signal }),
    });
};
