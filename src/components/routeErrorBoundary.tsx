import { type FC, useCallback } from "react";
import type { ErrorBoundaryProps } from "expo-router";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";

import { getErrorSummary } from "@/services/errors";

import { ErrorState } from "./errorState";

export const RouteErrorBoundary: FC<ErrorBoundaryProps> = ({
    error,
    retry,
}) => {
    const { reset } = useQueryErrorResetBoundary();

    const handleRetry = useCallback(() => {
        reset();
        void retry();
    }, [reset, retry]);

    return (
        <ErrorState message={getErrorSummary(error)} onRetry={handleRetry} />
    );
};
