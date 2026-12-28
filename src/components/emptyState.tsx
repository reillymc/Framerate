import type { FC, ReactNode } from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

interface EmptyStateProps {
    heading?: string;
    action?: ReactNode;
    style?: StyleProp<ViewStyle>;
}

export const EmptyState: FC<EmptyStateProps> = ({ heading, action, style }) => {
    const styles = useStyles(createStyles);

    return (
        <View style={[styles.container, style]}>
            {heading && (
                <Text style={styles.text} variant="body">
                    {heading}
                </Text>
            )}

            {action && <View style={styles.actionContainer}>{action}</View>}
        </View>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        flex: 1,
        paddingHorizontal: appTheme.page.horizontal,
        paddingBottom: 80,
        backgroundColor: palette.color.background,
    },
    text: {
        textAlign: "center",
        fontWeight: "600",
    },
    actionContainer: {
        marginTop: 16,
    },
}));
