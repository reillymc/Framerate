import { queryOptions, useQuery } from "@tanstack/react-query";

import { parseHost } from "@/helpers/host";
import { useSession } from "@/modules/auth";

const healthQueryOptions = (url: string, session: string | null) =>
    queryOptions({
        queryKey: ["health"] as const,
        staleTime: 0,
        queryFn: async ({ signal }) => {
            const options = {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    accept: "application/json",
                    // biome-ignore lint/style/useNamingConvention: unknown value
                    ...(session ? { Authorization: `Bearer ${session}` } : {}),
                },
                signal,
            };

            const response = await fetch(url, options);

            if (!response.ok) {
                return null;
            }

            const version = response.headers.get("version");

            return version ?? null;
        },
    });

export const useHealth = () => {
    const { session, host, defaultHost } = useSession();
    const url = `${parseHost(host).value ?? defaultHost}/health`;

    return useQuery(healthQueryOptions(url, session));
};
