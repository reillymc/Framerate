import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { type QueryClientConfig, QueryClient } from "@tanstack/react-query";

const CACHE_KEY = "FRAMERATE-QUERY-CACHE";
export const QUERY_CACHE_MAX_AGE_MS = 1000 * 60 * 60 * 24; // 24 hours
const MAX_QUERY_RETRIES = 2;

type ErrorWithResponse = {
    response?: {
        status?: number;
    };
};

const getHttpStatus = (error: unknown) => {
    if (!error || typeof error !== "object") return undefined;

    const { response } = error as ErrorWithResponse;
    return typeof response?.status === "number" ? response.status : undefined;
};

const isAbortError = (error: unknown) =>
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "AbortError";

/**
 * Retries transient network and server failures, but not ordinary client
 * errors or cancelled requests.
 */
const shouldRetryQuery = (failureCount: number, error: unknown) => {
    if (failureCount >= MAX_QUERY_RETRIES || isAbortError(error)) return false;

    const status = getHttpStatus(error);
    if (status === undefined || status === 408 || status === 429) return true;

    return status >= 500;
};

const queryClientConfig = {
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 15,
            gcTime: QUERY_CACHE_MAX_AGE_MS,
            retry: shouldRetryQuery,
        },
    },
} satisfies QueryClientConfig;

export const queryClient = new QueryClient(queryClientConfig);

export const persister = createAsyncStoragePersister({
    storage: AsyncStorage,
    key: CACHE_KEY,
    throttleTime: 3000,
});

/**
 * Clears the active in-memory cache and its persisted counterpart.
 */
export const clearQueryCache = async () => {
    queryClient.clear();
    await persister.removeClient();
};
