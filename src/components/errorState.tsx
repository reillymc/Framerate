import type { FC } from "react";
import { Action } from "@reillymc/react-native-components/actions";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { defineStyles, useStyles } from "@/theme";

interface ErrorStateProps {
    message: string;
    onRetry: () => void;
    title?: string;
    actionLabel?: string;
    variant?: "page" | "inline";
}

export const ErrorState: FC<ErrorStateProps> = ({
    message,
    onRetry,
    title = "Something went wrong",
    actionLabel = "Try again",
    variant = "page",
}) => {
    const styles = useStyles(createStyles);

    return (
        <EmptyState
            heading={title}
            description={message}
            action={<Action label={actionLabel} onPress={onRetry} />}
            style={
                variant === "inline" ? styles.inlineContainer : styles.container
            }
        />
    );
};

const createStyles = defineStyles(({ palette }) => ({
    container: {
        flex: 1,
        alignSelf: "stretch",
        justifyContent: "center",
        padding: palette.spacing.large,
        backgroundColor: palette.color.background,
    },
    inlineContainer: {
        alignSelf: "stretch",
        justifyContent: "center",
        padding: palette.spacing.large,
    },
}));
