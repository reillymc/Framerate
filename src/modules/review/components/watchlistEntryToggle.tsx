import type { FC } from "react";
import { ToggleInput } from "@reillymc/react-native-components/forms";

import { ErrorState, ToggleInputSkeleton } from "@/components";
import { getErrorSummary } from "@/services/errors";

interface WatchlistEntryToggleProps {
    error: unknown;
    hasEntry: boolean;
    isError: boolean;
    isLoading: boolean;
    mediaTitle: string;
    onChange: (value: boolean) => void;
    onRetry: () => void;
    value: boolean;
}

export const WatchlistEntryToggle: FC<WatchlistEntryToggleProps> = ({
    error,
    hasEntry,
    isError,
    isLoading,
    mediaTitle,
    onChange,
    onRetry,
    value,
}) => {
    if (hasEntry) {
        return (
            <ToggleInput
                label="Mark as watched"
                value={value}
                onChange={onChange}
                help={`${mediaTitle} is currently in your watchlist. ${
                    value
                        ? "It will be removed when this review is created."
                        : "It will remain there after this review is created."
                }`}
            />
        );
    }

    if (isLoading) {
        return <ToggleInputSkeleton label="Mark as watched" help />;
    }

    if (isError) {
        return (
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        );
    }

    return null;
};
