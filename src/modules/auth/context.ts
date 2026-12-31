import { createContext } from "react";

import type { AuthUser, FetchAPI, RegisteringUser } from "@/services";

export const SessionContext = createContext<{
    signIn: (credentials: AuthUser) => void;
    register: (credentials: RegisteringUser) => void;
    signOut: () => void;
    setHost: (host: string) => void;
    clearError: () => void;
    host: string | null;
    defaultHost: string | undefined;
    accessToken: string | null;
    authenticatedFetch: FetchAPI;
    userId: string | undefined;
    isLoading: boolean;
    isUpdatingSession: boolean;
    error: string | undefined;
}>({
    signIn: () => null,
    register: () => null,
    signOut: () => null,
    setHost: () => null,
    clearError: () => null,
    host: null,
    defaultHost: undefined,
    accessToken: null,
    authenticatedFetch: (input, init) => fetch(input, init),
    userId: undefined,
    isLoading: false,
    isUpdatingSession: false,
    error: undefined,
});
