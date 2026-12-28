import type { FC } from "react";
import { View } from "react-native";
import { Action } from "@reillymc/react-native-components/actions";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

interface ErrorStateProps {
    message: string;
    onRetry: () => void;
    title?: string;
    actionLabel?: string;
}

export const ErrorState: FC<ErrorStateProps> = ({
    message,
    onRetry,
    title = "Something went wrong",
    actionLabel = "Try again",
}) => {
    const styles = useStyles(createStyles);

    return (
        <View style={styles.container}>
            <Text variant="title">{title}</Text>
            <Text variant="body" style={styles.message}>
                {message}
            </Text>
            <Action variant="primary" label={actionLabel} onPress={onRetry} />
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
    message: {
        textAlign: "center",
    },
}));
