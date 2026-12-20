import type { FC } from "react";
import { View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Icon } from "@reillymc/react-native-components/icons";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useAppTheme, useStyles } from "@/theme";

interface StatusIndicatorProps {
    success?: string;
    warning?: string;
    error?: string;
}

export const StatusIndicator: FC<StatusIndicatorProps> = ({
    error,
    success,
}) => {
    const styles = useStyles(createStyles);
    const appTheme = useAppTheme();

    let icon: "info" | "check-circle-fill" | "x-circle-fill" = "info";
    let color = appTheme.status.warning;
    if (success) {
        icon = "check-circle-fill";
        color = appTheme.status.success;
    }
    if (error) {
        icon = "x-circle-fill";
        color = appTheme.status.error;
    }

    if (!(error || success)) return null;

    return (
        <View style={styles.errorContainer}>
            <Icon iconSet={Octicons} iconName={icon} theme={{ color }} />
            <Text variant="body" style={{ color }}>
                {error || success}
            </Text>
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    errorContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.small,
    },
}));
