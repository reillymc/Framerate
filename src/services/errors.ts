export class ApiError extends Error {
    readonly status: number;

    constructor(status: number, message?: string) {
        super(message ?? `Request failed with status ${status}`);
        this.name = "ApiError";
        this.status = status;
    }
}

type ErrorWithStatus = {
    cause?: unknown;
    name?: unknown;
    response?: {
        status?: unknown;
    };
    status?: unknown;
};

export const getErrorStatus = (error: unknown): number | undefined => {
    if (!error || typeof error !== "object") return undefined;

    const candidate = error as ErrorWithStatus;
    if (typeof candidate.response?.status === "number") {
        return candidate.response.status;
    }

    return typeof candidate.status === "number" ? candidate.status : undefined;
};

export const isAbortError = (error: unknown): boolean => {
    if (!error || typeof error !== "object") return false;

    const candidate = error as ErrorWithStatus;
    if (candidate.name === "AbortError") return true;

    return candidate.cause ? isAbortError(candidate.cause) : false;
};

const getMessageForStatus = (status: number, serverMessage?: string) => {
    if (status === 401) return "Your session has expired. Please sign in again.";
    if (status === 403)
        return (
            serverMessage ??
            "You do not have permission to perform this action."
        );
    if (status === 404) return "That information is no longer available.";
    if (status === 408) return "The request timed out. Please try again.";
    if (status === 409) return "That change conflicts with existing data.";
    if (status === 422) return serverMessage ?? "Some of the information is invalid.";
    if (status === 429) return "Too many requests. Please try again shortly.";
    if (status >= 500) return "The server had a problem. Please try again.";
    if (status >= 400) return serverMessage ?? "The request could not be completed.";

    return "Something went wrong. Please try again.";
};

export const getErrorSummary = (error: unknown) => {
    if (isAbortError(error)) {
        return "The request timed out. Please try again.";
    }

    const status = getErrorStatus(error);
    const name =
        error && typeof error === "object" && "name" in error
            ? error.name
            : undefined;

    if (status === undefined) {
        if (name === "FetchError" || error instanceof TypeError) {
            return "Unable to connect to the server. Check your connection and try again.";
        }

        return "Something went wrong. Please try again.";
    }

    return getMessageForStatus(status);
};

const getServerMessage = async (error: unknown) => {
    if (!error || typeof error !== "object") return undefined;

    const { response } = error as ErrorWithStatus & {
        response?: Response;
    };
    if (!response || typeof response.clone !== "function") return undefined;

    try {
        const body = await response.clone().json();
        if (
            body &&
            typeof body === "object" &&
            "message" in body &&
            typeof body.message === "string" &&
            body.message.trim()
        ) {
            return body.message.trim().slice(0, 200);
        }
    } catch {
        return undefined;
    }

    return undefined;
};

export const getErrorMessage = async (error: unknown) => {
    const summary = getErrorSummary(error);
    const status = getErrorStatus(error);

    if (status === undefined || status >= 500) return summary;

    const serverMessage = await getServerMessage(error);
    if (!serverMessage) return summary;

    return getMessageForStatus(status, serverMessage);
};
