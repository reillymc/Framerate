import { queryOptions, useQuery } from "@tanstack/react-query";

import { resolveBaseUrl } from "@/helpers/host";
import { useSession } from "@/modules/auth";
import { ApiError } from "@/services/errors";

const healthQueries = {
    status: (url: string) =>
        queryOptions({
            queryKey: ["health", url] as const,
            staleTime: 0,
            queryFn: async ({ signal }) => {
                const options = {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        accept: "application/json",
                    },
                    signal,
                };

                const response = await fetch(url, options);

                if (!response.ok) {
                    throw new ApiError(response.status);
                }

                const version = response.headers.get("version");

                return version ?? null;
            },
        }),
};

export const useHealth = () => {
    const { host } = useSession();
    const url = `${resolveBaseUrl(host) ?? ""}/health`;

    return useQuery(healthQueries.status(url));
};
