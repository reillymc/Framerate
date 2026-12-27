import { type FC, useCallback } from "react";
import { View } from "react-native";
import type { ErrorBoundaryProps } from "expo-router";
import { Button } from "@reillymc/react-native-components/actions";
import { Text } from "@reillymc/react-native-components/typography";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";

import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

export const RouteErrorBoundary: FC<ErrorBoundaryProps> = ({
    error,
    retry,
}) => {
    const { reset } = useQueryErrorResetBoundary();
    const styles = useStyles(createStyles);

    const handleRetry = useCallback(() => {
        reset();
        void retry();
    }, [reset, retry]);

    return (
        <View style={styles.container}>
            <Text variant="title">Something went wrong</Text>
            <Text variant="body" style={styles.message}>
                {getErrorSummary(error)}
            </Text>
            <Button label="Try again" onPress={handleRetry} />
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
