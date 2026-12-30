import { type FC, type PropsWithChildren, useEffect, useState } from "react";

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

import { createAuthenticatedFetch } from "../authenticatedFetch";
import { SessionContext } from "../context";
import { useAuthStorage } from "../hooks";
import { createSessionRefreshController } from "../sessionRefresh";

export const SessionProvider: FC<PropsWithChildren> = ({ children }) => {
    const {
        host,
        credentials,
        isLoading: isLoadingStorage,
        setHost: setStoredHost,
        setCredentials: setStoredCredentials,
        clearCredentials,
    } = useAuthStorage();

    const [error, setError] = useState<string>();
    const [loading, setLoading] = useState(false);
    const [restored, setRestored] = useState(false);

    const [sessionController] = useState(() =>
        createSessionRefreshController({
            refreshAccessToken: async (refreshToken, baseUrl) => {
                const refreshClient = new AuthenticationApi(
                    new Configuration({
                        basePath: baseUrl,
                        middleware: [LoggerMiddleware, SignalMiddleware],
                    }),
                );
                const response = await refreshClient.refresh({
                    refreshRequest: { refreshToken },
                });
                return response.token;
            },
            onAccessTokenRefreshed: async (snapshot) => {
                await setStoredCredentials({
                    accessToken: snapshot.accessToken,
                    refreshToken: snapshot.refreshToken,
                    userId: snapshot.userId,
                });
            },
        }),
    );

    useEffect(() => {
        if (isLoadingStorage || restored) return;

        if (credentials) {
            sessionController.startSession({
                accessToken: credentials.accessToken,
                refreshToken: credentials.refreshToken,
                userId: credentials.userId,
                baseUrl: resolveBaseUrl(host),
            });
        }
        setRestored(true);
    }, [isLoadingStorage, restored, credentials, host, sessionController]);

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

    const applyCredentials = async (
        accessToken: string,
        refreshToken: string,
        userId: string,
    ) => {
        if (
            typeof accessToken !== "string" ||
            !accessToken ||
            typeof refreshToken !== "string" ||
            !refreshToken ||
            typeof userId !== "string" ||
            !userId
        ) {
            setError(
                "The server returned an invalid session. Please try again.",
            );
            return;
        }

        await clearCache();
        sessionController.startSession({
            accessToken,
            refreshToken,
            userId,
            baseUrl: basePath,
        });
        await setStoredCredentials({ accessToken, refreshToken, userId });
        setError(undefined);
    };

    const expireSession = async (epoch: number) => {
        if (!sessionController.endSession(epoch)) return;

        setError("Your session has expired. Please sign in again.");
        const clearingStorage = clearCredentials();
        await Promise.all([clearCache(), clearingStorage]);
    };

    const authenticatedFetch = createAuthenticatedFetch({
        getCredentials: sessionController.getSnapshot,
        refreshAccessToken: sessionController.refreshAfterUnauthorized,
        expireSession,
    });

    const signIn = (authUser: AuthUser) => {
        setLoading(true);
        return authenticationService
            .login({ authUser })
            .then(async (response) => {
                if (!response) return;

                await applyCredentials(
                    response.token,
                    response.refreshToken,
                    response.userId,
                );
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

                await applyCredentials(
                    response.token,
                    response.refreshToken,
                    response.userId,
                );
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
        sessionController.endSession();
        void runSessionUpdate(clearCredentials, "Unable to complete sign out:");
    };

    const setHost = (nextHost: string) => {
        const parsed = parseHost(nextHost);

        if (parsed.error || parsed.value === host) return;

        sessionController.endSession();
        void runSessionUpdate(
            () => setStoredHost(parsed.value),
            "Unable to update server host:",
        );
    };

    const clearError = () => {
        setError(undefined);
    };

    const value = {
        host,
        defaultHost: DEFAULT_BASE_URL,
        accessToken: credentials?.accessToken ?? null,
        authenticatedFetch,
        userId: credentials?.userId,
        error,
        isLoading: isLoadingStorage || !restored,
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
