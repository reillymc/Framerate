import { type FC, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Icon } from "@reillymc/react-native-components/icons";
import { Text } from "@reillymc/react-native-components/typography";

import { type AppStylesContext, useAppTheme, useStyles } from "@/theme";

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
    const theme = useAppTheme();

    const { icon, color } = useMemo(() => {
        if (error) {
            return { icon: "x-circle-fill" as const, color: theme.color.error };
        }
        if (success) {
            return {
                icon: "check-circle-fill" as const,
                color: theme.color.success,
            };
        }
        return { icon: "info" as const, color: theme.color.warning };
    }, [error, success, theme.color]);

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

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        errorContainer: {
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.small,
        },
    });
