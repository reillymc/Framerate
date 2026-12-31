import type { FC } from "react";
import { Platform, View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconButton } from "@reillymc/react-native-components/actions";
import { Status } from "@reillymc/react-native-components/feedback";

import { defineStyles, useStyles } from "@/theme";

interface HostActionsProps {
    host: string | null;
    onSettingsPress?: () => void;
}

export const HostActions: FC<HostActionsProps> = ({
    host,
    onSettingsPress,
}) => {
    const styles = useStyles(createStyles);

    return (
        <View style={styles.settings}>
            <IconButton
                iconSet={Octicons}
                iconName="gear"
                onPress={onSettingsPress}
            />
            {host && (
                <Status
                    iconSet={Octicons}
                    iconName="alert-fill"
                    tone="warning"
                    size="caption"
                    message={`Connecting to: ${host}`}
                />
            )}
        </View>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    settings: {
        flex: 1,
        flexDirection: "row-reverse",
        alignItems: "center",
        justifyContent: "space-between",
        gap: palette.spacing.medium,
        position: "absolute",
        bottom: Platform.OS === "web" ? 32 : appTheme.page.bottom,
        right: Platform.OS === "web" ? 32 : appTheme.page.horizontal,
        left: Platform.OS === "web" ? 32 : appTheme.page.horizontal,
    },
}));
