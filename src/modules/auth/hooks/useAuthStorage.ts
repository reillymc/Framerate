import { useEffect, useState } from "react";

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

    const setHost = async (nextHost: string | null) => {
        await Promise.all([writeHost(nextHost), writeCredentials(null, null)]);

        setSessionState(null);
        setUserIdState(null);
        setHostState(nextHost);
    };

    const setCredentials = async (token: string, nextUserId: string) => {
        await writeCredentials(token, nextUserId);

        setUserIdState(nextUserId);
        setSessionState(token);
    };

    const clearCredentials = async () => {
        await writeCredentials(null, null);

        setSessionState(null);
        setUserIdState(null);
    };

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
