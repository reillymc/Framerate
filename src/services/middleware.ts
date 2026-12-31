import type { Middleware } from "./framerateBackend";

const LOG_CALLS = process.env.EXPO_PUBLIC_LOG_CALLS === "true";

export const LoggerMiddleware: Middleware = {
    pre: (context) => {
        if (__DEV__ && LOG_CALLS) {
            console.debug(context.init.method, context.url);
        }

        return Promise.resolve(context);
    },
    onError: (context) => {
        if (__DEV__) {
            console.warn(`Network response was not ok for ${context.url}`);
        }
        return Promise.resolve(context.response);
    },
};

export const SignalMiddleware: Middleware = {
    pre: (context) => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);

        // Avoid leaking timers once the request settles.
        const originalSignal = context.init.signal;
        const abort = () => {
            clearTimeout(timeout);
            controller.abort();
        };

        if (originalSignal) {
            if (originalSignal.aborted) {
                abort();
            } else {
                originalSignal.addEventListener("abort", abort, { once: true });
            }
        }

        controller.signal.addEventListener(
            "abort",
            () => {
                originalSignal?.removeEventListener("abort", abort);
                clearTimeout(timeout);
            },
            { once: true },
        );

        context.init.signal = controller.signal;

        return Promise.resolve(context);
    },
};
