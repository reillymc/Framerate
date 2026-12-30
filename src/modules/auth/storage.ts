import { Platform } from "react-native";
import { deleteItemAsync, getItemAsync, setItemAsync } from "expo-secure-store";

const HOST_KEY = "host";
const CREDENTIALS_KEY = "credentials";

export type AuthCredentials = {
    accessToken: string;
    refreshToken: string;
    userId: string;
};

export type StoredAuthState = {
    host: string | null;
    credentials: AuthCredentials | null;
};

const readValue = async (key: string): Promise<string | null> => {
    if (Platform.OS === "web") {
        if (typeof window === "undefined") return null;

        try {
            return window.localStorage.getItem(key);
        } catch (error) {
            console.error("Web storage is unavailable:", error);
            return null;
        }
    }

    try {
        return await getItemAsync(key);
    } catch (error) {
        console.error(`Unable to read stored value ${key}:`, error);
        return null;
    }
};

const writeValue = async (key: string, value: string | null): Promise<void> => {
    if (Platform.OS === "web") {
        if (typeof window === "undefined") return;

        try {
            if (value === null) {
                window.localStorage.removeItem(key);
            } else {
                window.localStorage.setItem(key, value);
            }
        } catch (error) {
            console.error("Web storage is unavailable:", error);
        }
        return;
    }

    try {
        if (value === null) {
            await deleteItemAsync(key);
        } else {
            await setItemAsync(key, value);
        }
    } catch (error) {
        console.error(`Unable to write stored value ${key}:`, error);
    }
};

const parseCredentials = (value: string | null): AuthCredentials | null => {
    if (!value) return null;

    try {
        const parsed: unknown = JSON.parse(value);

        if (
            parsed &&
            typeof parsed === "object" &&
            "accessToken" in parsed &&
            typeof parsed.accessToken === "string" &&
            parsed.accessToken &&
            "refreshToken" in parsed &&
            typeof parsed.refreshToken === "string" &&
            parsed.refreshToken &&
            "userId" in parsed &&
            typeof parsed.userId === "string" &&
            parsed.userId
        ) {
            return {
                accessToken: parsed.accessToken,
                refreshToken: parsed.refreshToken,
                userId: parsed.userId,
            };
        }
    } catch (error) {
        console.error("Unable to parse stored credentials:", error);
    }

    return null;
};

/**
 * Loads persisted auth state.
 *
 * Native values live in SecureStore. On web they use localStorage so auth state
 * and the custom host persist across browser sessions.
 */
export const readAuthStorage = async (): Promise<StoredAuthState> => {
    const [host, credentials] = await Promise.all([
        readValue(HOST_KEY),
        readValue(CREDENTIALS_KEY),
    ]);

    return { host, credentials: parseCredentials(credentials) };
};

export const writeHost = (host: string | null) => writeValue(HOST_KEY, host);

let credentialWriteQueue: Promise<void> = Promise.resolve();

export const writeCredentials = (credentials: AuthCredentials | null) => {
    const value = credentials ? JSON.stringify(credentials) : null;
    const write = credentialWriteQueue.then(() =>
        writeValue(CREDENTIALS_KEY, value),
    );

    credentialWriteQueue = write.catch(() => undefined);
    return write;
};
