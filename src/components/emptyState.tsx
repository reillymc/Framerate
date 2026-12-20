import type { FC, ReactNode } from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";
import { Text } from "@reillymc/react-native-components/typography";

import { type AppStylesContext, useStyles } from "@/theme";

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

const createStyles = ({ appTheme: { color } }: AppStylesContext) =>
    StyleSheet.create({
        container: {
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            flex: 1,
            paddingBottom: 80,
            backgroundColor: color.background,
        },
        text: {
            textAlign: "center",
            fontWeight: "600",
        },
        actionContainer: {
            marginTop: 16,
        },
    });
