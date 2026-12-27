import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import {
    MutationCache,
    type QueryClientConfig,
    QueryClient,
} from "@tanstack/react-query";

import { getErrorStatus, isAbortError } from "./errors";
import { showErrorToast } from "./toastStore";

const CACHE_KEY = "FRAMERATE-QUERY-CACHE";
export const QUERY_CACHE_MAX_AGE_MS = 1000 * 60 * 60 * 24; // 24 hours
const MAX_QUERY_RETRIES = 2;

/**
 * Retries transient network and server failures, but not ordinary client
 * errors or cancelled requests.
 */
const shouldRetryQuery = (failureCount: number, error: unknown) => {
    if (failureCount >= MAX_QUERY_RETRIES || isAbortError(error)) return false;

    const status = getErrorStatus(error);
    if (status === undefined || status === 408 || status === 429) return true;

    return status >= 500;
};

const queryClientConfig = {
    mutationCache: new MutationCache({
        onError: (error) => {
            void showErrorToast(error);
        },
    }),
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 15,
            gcTime: QUERY_CACHE_MAX_AGE_MS,
            retry: shouldRetryQuery,
            throwOnError: (error, query) =>
                getErrorStatus(error) !== 401 &&
                query.state.data === undefined,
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
