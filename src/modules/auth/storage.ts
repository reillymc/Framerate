import { Platform } from "react-native";
import { deleteItemAsync, getItemAsync, setItemAsync } from "expo-secure-store";

const HOST_KEY = "host";
const SESSION_KEY = "session";
const USER_ID_KEY = "userId";

export type StoredAuthState = {
    host: string | null;
    session: string | null;
    userId: string | null;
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

/**
 * Loads persisted auth state.
 *
 * Native values live in SecureStore. On web they use localStorage so auth state
 * and the custom host persist across browser sessions.
 */
export const readAuthStorage = async (): Promise<StoredAuthState> => {
    const [host, session, userId] = await Promise.all([
        readValue(HOST_KEY),
        readValue(SESSION_KEY),
        readValue(USER_ID_KEY),
    ]);

    return { host, session, userId };
};

export const writeHost = (host: string | null) => writeValue(HOST_KEY, host);

export const writeCredentials = (
    session: string | null,
    userId: string | null,
) =>
    Promise.all([
        writeValue(SESSION_KEY, session),
        writeValue(USER_ID_KEY, userId),
    ]);
