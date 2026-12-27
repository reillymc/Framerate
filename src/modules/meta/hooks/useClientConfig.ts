import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { MetaKeys } from "./keys";

export const useClientConfig = () => {
    const { meta } = useFramerateServices();

    return useQuery({
        queryKey: MetaKeys.clientConfig,
        queryFn: ({ signal }) => meta.getClientConfig({ signal }),
        staleTime: 1000 * 60 * 60 * 24,
    });
};
