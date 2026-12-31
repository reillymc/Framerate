import { useEffect, useState } from "react";

import {
    type AuthCredentials,
    readAuthStorage,
    writeCredentials,
    writeHost,
} from "../storage";

export const useAuthStorage = () => {
    const [host, setHostState] = useState<string | null>(null);
    const [credentials, setCredentialsState] = useState<AuthCredentials | null>(
        null,
    );
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        readAuthStorage()
            .then((stored) => {
                if (cancelled) return;

                setHostState(stored.host);
                setCredentialsState(stored.credentials);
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
        setHostState(nextHost);
        setCredentialsState(null);

        await Promise.all([writeHost(nextHost), writeCredentials(null)]);
    };

    const setCredentials = async (nextCredentials: AuthCredentials) => {
        setCredentialsState(nextCredentials);

        await writeCredentials(nextCredentials);
    };

    const clearCredentials = async () => {
        setCredentialsState(null);

        await writeCredentials(null);
    };

    return {
        host,
        credentials,
        isLoading,
        setHost,
        setCredentials,
        clearCredentials,
    };
};
