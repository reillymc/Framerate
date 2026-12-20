import type { FC } from "react";
import { Platform, StyleSheet, View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconButton } from "@reillymc/react-native-components/actions";
import { Icon } from "@reillymc/react-native-components/icons";
import { Text } from "@reillymc/react-native-components/typography";

import { type AppStylesContext, useAppTheme, useStyles } from "@/theme";

interface HostActionsProps {
    host: string | null;
    onSettingsPress?: () => void;
}

export const HostActions: FC<HostActionsProps> = ({
    host,
    onSettingsPress,
}) => {
    const styles = useStyles(createStyles);
    const theme = useAppTheme();

    return (
        <View style={styles.settings}>
            <IconButton
                iconSet={Octicons}
                iconName="gear"
                onPress={onSettingsPress}
            />
            {host && (
                <View style={styles.hostWarningContainer}>
                    <Icon
                        iconSet={Octicons}
                        iconName="alert-fill"
                        theme={{ color: theme.color.warning }}
                    />
                    <Text
                        variant="caption"
                        numberOfLines={1}
                        style={styles.text}
                    >
                        Connecting to: {host}
                    </Text>
                </View>
            )}
        </View>
    );
};

const createStyles = ({
    appTheme: { color, spacing, border },
}: AppStylesContext) =>
    StyleSheet.create({
        settings: {
            flex: 1,
            flexDirection: "row-reverse",
            alignItems: "center",
            justifyContent: "space-between",
            gap: spacing.large,
            position: "absolute",
            bottom: Platform.OS === "web" ? 32 : 48,
            right: Platform.OS === "web" ? 32 : 48,
            left: Platform.OS === "web" ? 32 : 48,
        },
        hostWarningContainer: {
            flexDirection: "row",
            maxWidth: "80%",
            gap: spacing.small,
            backgroundColor: color.background,
            borderRadius: border.radius.loose,
            padding: spacing.tiny + 2,
        },
        text: {
            flex: 1,
        },
    });
