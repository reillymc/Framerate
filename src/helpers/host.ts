export const DEFAULT_BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export type ParsedHost = {
    value: string | null;
    error?: string;
    isInsecure?: boolean;
};

/**
 * Validates and normalizes a user-supplied API host.
 *
 * Returns the origin (plus any base path) without a trailing slash. Only HTTP(S)
 * URLs are accepted; callers should display the insecure warning when plain
 * HTTP is used outside development.
 */
export const parseHost = (input: string | null | undefined): ParsedHost => {
    const trimmed = input?.trim();

    if (!trimmed) {
        return { value: null };
    }

    let url: URL;

    try {
        url = new URL(trimmed);
    } catch {
        return { value: null, error: "Enter a valid server URL" };
    }

    if (url.protocol !== "https:" && url.protocol !== "http:") {
        return {
            value: null,
            error: "Server URL must start with https:// or http://",
        };
    }

    if (url.search || url.hash) {
        return {
            value: null,
            error: "Server URL must not contain query parameters or fragments",
        };
    }

    const pathname = url.pathname.replace(/\/+$/, "");
    const normalized = `${url.origin}${pathname}`;

    return {
        value: normalized,
        isInsecure: url.protocol === "http:" && !isLocalHost(url.hostname),
    };
};

export const resolveBaseUrl = (host: string | null | undefined) =>
    parseHost(host).value ?? DEFAULT_BASE_URL;

const isLocalHost = (hostname: string) =>
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    hostname.endsWith(".local");
