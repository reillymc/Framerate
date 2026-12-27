import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { ShowCollectionKeys } from "./keys";

export const useShowCollections = () => {
    const { showCollections } = useFramerateServices();

    return useQuery({
        queryKey: ShowCollectionKeys.base,
        queryFn: ({ signal }) => showCollections.findAll({ signal }),
    });
};
