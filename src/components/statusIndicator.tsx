import { type FC, useMemo } from "react";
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

    const { icon, color } = useMemo(() => {
        if (error) {
            return {
                icon: "x-circle-fill" as const,
                color: appTheme.status.error,
            };
        }
        if (success) {
            return {
                icon: "check-circle-fill" as const,
                color: appTheme.status.success,
            };
        }
        return { icon: "info" as const, color: appTheme.status.warning };
    }, [error, success, appTheme.status]);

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
