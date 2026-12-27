import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { showCollectionQueries } from "./queries";

export const useCollectionsForShow = (showId: number | undefined) => {
    const { showCollections } = useFramerateServices();

    return useQuery(showCollectionQueries.byShow(showCollections, showId));
};
