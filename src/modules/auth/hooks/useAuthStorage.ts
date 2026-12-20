import { useCallback, useEffect, useState } from "react";

import { readAuthStorage, writeCredentials, writeHost } from "../storage";

export const useAuthStorage = () => {
    const [host, setHostState] = useState<string | null>(null);
    const [session, setSessionState] = useState<string | null>(null);
    const [userId, setUserIdState] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        readAuthStorage()
            .then((stored) => {
                if (cancelled) return;

                setHostState(stored.host);
                setSessionState(stored.session);
                setUserIdState(stored.userId);
            })
            .catch((error) => {
                console.error("Unable to load auth state:", error);
            })
            .finally(() => {
                if (!cancelled) setIsLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const setHost = useCallback((nextHost: string | null) => {
        setHostState(nextHost);
        void writeHost(nextHost);
    }, []);

    const setCredentials = useCallback((token: string, nextUserId: string) => {
        setSessionState(token);
        setUserIdState(nextUserId);
        void writeCredentials(token, nextUserId);
    }, []);

    const clearCredentials = useCallback(() => {
        setSessionState(null);
        setUserIdState(null);
        void writeCredentials(null, null);
    }, []);

    return {
        host,
        session,
        userId,
        isLoading,
        setHost,
        setCredentials,
        clearCredentials,
    };
};
