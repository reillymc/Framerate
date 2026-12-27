import { queryOptions, useQuery } from "@tanstack/react-query";

import { resolveBaseUrl } from "@/helpers/host";
import { useSession } from "@/modules/auth";
import { ApiError } from "@/services/errors";

const healthQueries = {
    status: (url: string, session: string | null) =>
        queryOptions({
            queryKey: ["health"] as const,
            staleTime: 0,
            throwOnError: false,
            queryFn: async ({ signal }) => {
                const options = {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        accept: "application/json",
                        ...(session
                            ? { authorization: `Bearer ${session}` }
                            : {}),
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
    const { session, host } = useSession();
    const url = `${resolveBaseUrl(host) ?? ""}/health`;

    return useQuery(healthQueries.status(url, session));
};
