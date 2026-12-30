import type { FetchAPI } from "@/services";

import type { SessionSnapshot } from "./sessionRefresh";

type AuthenticatedFetchOptions = {
    getCredentials: () => SessionSnapshot | null;
    refreshAccessToken: (
        failedAccessToken: string,
        epoch: number,
    ) => Promise<string | null>;
    expireSession: (epoch: number) => void | Promise<void>;
    fetch?: FetchAPI;
};

const withAuthorization = (
    init: RequestInit | undefined,
    accessToken: string | undefined,
) => {
    const headers = new Headers(init?.headers);

    if (accessToken) {
        headers.set("Authorization", `Bearer ${accessToken}`);
    } else {
        headers.delete("Authorization");
    }

    return { ...init, headers };
};

export const createAuthenticatedFetch = ({
    getCredentials,
    refreshAccessToken,
    expireSession,
    fetch: fetchOverride,
}: AuthenticatedFetchOptions): FetchAPI => {
    const baseFetch: FetchAPI =
        fetchOverride ?? ((input, init) => globalThis.fetch(input, init));

    return async (input, init) => {
        const credentials = getCredentials();
        const response = await baseFetch(
            input,
            withAuthorization(init, credentials?.accessToken),
        );

        if (response.status !== 401 || !credentials) {
            return response;
        }

        const accessToken = await refreshAccessToken(
            credentials.accessToken,
            credentials.epoch,
        );

        if (accessToken === null) {
            await expireSession(credentials.epoch);
            return response;
        }

        const retryResponse = await baseFetch(
            input,
            withAuthorization(init, accessToken),
        );

        if (retryResponse.status === 401) {
            await expireSession(credentials.epoch);
        }

        return retryResponse;
    };
};
