import type { FC } from "react";
import { View } from "react-native";
import { Button } from "@reillymc/react-native-components/actions";
import { Text } from "@reillymc/react-native-components/typography";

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
        <View
            style={
                variant === "inline" ? styles.inlineContainer : styles.container
            }
        >
            <Text variant={variant === "inline" ? "heading" : "title"}>
                {title}
            </Text>
            <Text variant="body" style={styles.message}>
                {message}
            </Text>
            <Button label={actionLabel} onPress={onRetry} />
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: palette.spacing.medium,
        padding: palette.spacing.large,
        backgroundColor: palette.color.background,
    },
    inlineContainer: {
        alignItems: "center",
        justifyContent: "center",
        gap: palette.spacing.medium,
        padding: palette.spacing.large,
    },
    message: {
        textAlign: "center",
    },
}));
