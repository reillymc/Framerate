import {
    type FC,
    type PropsWithChildren,
    useCallback,
    useMemo,
    useState,
} from "react";
import { useQueryClient } from "@tanstack/react-query";

import { parseHost } from "@/helpers/host";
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

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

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

    const queryClient = useQueryClient();

    const [error, setError] = useState<string>();
    const [loading, setLoading] = useState(false);

    const middleware: Middleware = useMemo(
        () => ({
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
        }),
        [],
    );

    const basePath = useMemo(() => parseHost(host).value ?? BASE_URL, [host]);

    const authenticationService = useMemo(
        () =>
            new AuthenticationApi(
                new Configuration({
                    basePath,
                    middleware: [
                        LoggerMiddleware,
                        SignalMiddleware,
                        middleware,
                    ],
                }),
            ),
        [basePath, middleware],
    );

    const clearLocalSession = useCallback(() => {
        clearCredentials();
        setError(undefined);
    }, [clearCredentials]);

    const setCredentials = useCallback(
        (token: string, nextUserId: string) => {
            setStoredCredentials(token, nextUserId);
            setError(undefined);
        },
        [setStoredCredentials],
    );

    const signIn = useCallback(
        (authUser: AuthUser) => {
            setLoading(true);
            return authenticationService
                .login({ authUser })
                .then((response) => {
                    if (!response) return;

                    queryClient.clear();
                    setCredentials(response.token, response.userId);
                })
                .catch(() => null)
                .finally(() => {
                    setLoading(false);
                });
        },
        [authenticationService, queryClient, setCredentials],
    );

    const register = useCallback(
        (registeringUser: RegisteringUser) => {
            setLoading(true);
            return authenticationService
                .register({ registeringUser })
                .then((response) => {
                    if (!response) return;

                    queryClient.clear();
                    setCredentials(response.token, response.userId);
                })
                .catch(() => null)
                .finally(() => {
                    setLoading(false);
                });
        },
        [authenticationService, queryClient, setCredentials],
    );

    const signOut = useCallback(() => {
        clearLocalSession();
        void clearQueryCache();
    }, [clearLocalSession]);

    const setHost = useCallback(
        (nextHost: string) => {
            const parsed = parseHost(nextHost);

            if (parsed.error) return;

            setStoredHost(parsed.value);

            if (parsed.value !== host) {
                clearLocalSession();
                void clearQueryCache();
            }
        },
        [clearLocalSession, host, setStoredHost],
    );

    const clearError = useCallback(() => {
        setError(undefined);
    }, []);

    const value = useMemo(
        () => ({
            host,
            defaultHost: BASE_URL,
            session,
            userId: userId ?? undefined,
            error,
            isLoading: isLoadingStorage,
            isSigningIn: loading,
            signIn,
            register,
            signOut,
            setHost,
            clearError,
        }),
        [
            clearError,
            error,
            host,
            isLoadingStorage,
            loading,
            register,
            session,
            setHost,
            signIn,
            signOut,
            userId,
        ],
    );

    return (
        <SessionContext.Provider value={value}>
            {children}
        </SessionContext.Provider>
    );
};
