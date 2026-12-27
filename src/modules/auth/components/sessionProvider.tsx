import { type FC, type PropsWithChildren, useState } from "react";

import { DEFAULT_BASE_URL, parseHost, resolveBaseUrl } from "@/helpers/host";
import {
    AuthenticationApi,
    type AuthUser,
    Configuration,
    LoggerMiddleware,
    type Middleware,
    type RegisteringUser,
    SignalMiddleware,
} from "@/services";
import { clearQueryCache } from "@/services/queryClient";

import { SessionContext } from "../context";
import { useAuthStorage } from "../hooks";

export const SessionProvider: FC<PropsWithChildren> = ({ children }) => {
    const {
        host,
        session,
        userId,
        isLoading: isLoadingStorage,
        setHost: setStoredHost,
        setCredentials: setStoredCredentials,
        clearCredentials,
    } = useAuthStorage();

    const [error, setError] = useState<string>();
    const [loading, setLoading] = useState(false);

    const middleware: Middleware = {
        post: async (context) => {
            if (!context.response?.ok) {
                try {
                    const body = await context.response.json();
                    setError(`${body.message}`);
                } catch {
                    setError("An unknown error occurred");
                }
            }
            return context.response;
        },
        onError: (context) => {
            setError("Unable to connect to host");
            return Promise.resolve(context.response);
        },
    };

    const basePath = resolveBaseUrl(host);

    const authenticationService = new AuthenticationApi(
        new Configuration({
            basePath,
            middleware: [LoggerMiddleware, SignalMiddleware, middleware],
        }),
    );

    const clearCache = async () => {
        try {
            await clearQueryCache();
        } catch (error) {
            console.warn("Unable to clear persisted query cache:", error);
        }
    };

    const applyCredentials = async (token: string, nextUserId: string) => {
        await clearCache();
        await setStoredCredentials(token, nextUserId);
        setError(undefined);
    };

    const signIn = (authUser: AuthUser) => {
        setLoading(true);
        return authenticationService
            .login({ authUser })
            .then(async (response) => {
                if (!response) return;

                await applyCredentials(response.token, response.userId);
            })
            .catch(() => null)
            .finally(() => {
                setLoading(false);
            });
    };

    const register = (registeringUser: RegisteringUser) => {
        setLoading(true);
        return authenticationService
            .register({ registeringUser })
            .then(async (response) => {
                if (!response) return;

                await applyCredentials(response.token, response.userId);
            })
            .catch(() => null)
            .finally(() => {
                setLoading(false);
            });
    };

    const runSessionUpdate = async (
        update: () => Promise<void>,
        failureMessage: string,
    ) => {
        setLoading(true);
        setError(undefined);

        try {
            await clearCache();
            await update();
        } catch (error) {
            console.error(failureMessage, error);
        } finally {
            setLoading(false);
        }
    };

    const signOut = () => {
        void runSessionUpdate(clearCredentials, "Unable to complete sign out:");
    };

    const setHost = (nextHost: string) => {
        const parsed = parseHost(nextHost);
        const nextValue = parsed.value;

        if (parsed.error || !nextValue || nextValue === host) return;

        void runSessionUpdate(
            () => setStoredHost(nextValue),
            "Unable to update server host:",
        );
    };

    const clearError = () => {
        setError(undefined);
    };

    const value = {
        host,
        defaultHost: DEFAULT_BASE_URL,
        session,
        userId: userId ?? undefined,
        error,
        isLoading: isLoadingStorage,
        isUpdatingSession: loading,
        signIn,
        register,
        signOut,
        setHost,
        clearError,
    };

    return (
        <SessionContext.Provider value={value}>
            {children}
        </SessionContext.Provider>
    );
};
