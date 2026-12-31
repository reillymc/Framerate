import { getErrorMessage } from "./errors";

type ToastMessage = {
    id: number;
    message: string;
    durationMs: number;
};

const DEFAULT_TOAST_DURATION_MS = 5000;

let currentToast: ToastMessage | null = null;
let nextToastId = 0;
let latestErrorRequest = 0;
const listeners = new Set<() => void>();

const emit = () => {
    for (const listener of listeners) {
        listener();
    }
};

export const subscribeToToast = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

export const getToastSnapshot = () => currentToast;

const showToast = (
    message: string,
    durationMs = DEFAULT_TOAST_DURATION_MS,
) => {
    currentToast = {
        id: ++nextToastId,
        message,
        durationMs,
    };
    emit();
};

export const dismissToast = (id?: number) => {
    if (id !== undefined && currentToast?.id !== id) return;

    currentToast = null;
    emit();
};

export const showErrorToast = async (error: unknown) => {
    const requestId = ++latestErrorRequest;
    const message = await getErrorMessage(error);

    if (requestId === latestErrorRequest) {
        showToast(message);
    }
};
