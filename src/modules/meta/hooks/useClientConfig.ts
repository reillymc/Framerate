import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { metaQueries } from "./queries";

export const useClientConfig = () => {
    const { meta } = useFramerateServices();

    return useQuery(metaQueries.clientConfig(meta));
};
