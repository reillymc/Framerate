import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { showCollectionQueries } from "./queries";

export const useShowCollections = () => {
    const { showCollections } = useFramerateServices();

    return useQuery(showCollectionQueries.list(showCollections));
};
