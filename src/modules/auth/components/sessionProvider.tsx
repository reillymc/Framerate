import { type FC, type PropsWithChildren, useState } from "react";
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

    const basePath = parseHost(host).value ?? BASE_URL;

    const authenticationService = new AuthenticationApi(
        new Configuration({
            basePath,
            middleware: [LoggerMiddleware, SignalMiddleware, middleware],
        }),
    );

    const clearLocalSession = () => {
        clearCredentials();
        setError(undefined);
    };

    const setCredentials = (token: string, nextUserId: string) => {
        setStoredCredentials(token, nextUserId);
        setError(undefined);
    };

    const signIn = (authUser: AuthUser) => {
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
    };

    const register = (registeringUser: RegisteringUser) => {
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
    };

    const signOut = () => {
        clearLocalSession();
        void clearQueryCache();
    };

    const setHost = (nextHost: string) => {
        const parsed = parseHost(nextHost);

        if (parsed.error) return;

        setStoredHost(parsed.value);

        if (parsed.value !== host) {
            clearLocalSession();
            void clearQueryCache();
        }
    };

    const clearError = () => {
        setError(undefined);
    };

    const value = {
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
    };

    return (
        <SessionContext.Provider value={value}>
            {children}
        </SessionContext.Provider>
    );
};
