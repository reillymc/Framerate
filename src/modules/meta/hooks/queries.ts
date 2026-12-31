import { queryOptions } from "@tanstack/react-query";

import type { MetaApiInterface } from "@/services";

import { MetaKeys } from "./keys";

export const metaQueries = {
    clientConfig: (meta: MetaApiInterface) =>
        queryOptions({
            queryKey: MetaKeys.clientConfig,
            queryFn: ({ signal }) => meta.getClientConfig({ signal }),
        }),
};
