import type { FC } from "react";
import {
    Pressable,
    type StyleProp,
    StyleSheet,
    View,
    type ViewStyle,
} from "react-native";
import { type Href, Link } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Icon } from "@reillymc/react-native-components/icons";
import { Text } from "@reillymc/react-native-components/typography";

import { type AppStylesContext, useAppTheme, useStyles } from "@/theme";

interface SectionHeadingProps {
    title: string | undefined;
    href?: Href;
    style?: StyleProp<ViewStyle>;
}

export const SectionHeading: FC<SectionHeadingProps> = ({
    title,
    href,
    style,
}) => {
    const styles = useStyles(createStyles);
    const theme = useAppTheme();

    const content = (
        <>
            <Text variant="title">{title}</Text>
            {href && (
                <Icon
                    iconSet={Octicons}
                    iconName="chevron-right"
                    size="large"
                    theme={{ color: theme.color.textSecondary }}
                />
            )}
        </>
    );

    if (href) {
        return (
            <Link href={href} asChild>
                <Pressable>
                    {({ pressed }) => (
                        <View
                            style={[
                                styles.container,
                                pressed && styles.pressed,
                                style,
                            ]}
                        >
                            {content}
                        </View>
                    )}
                </Pressable>
            </Link>
        );
    }

    return <View style={[styles.container, style]}>{content}</View>;
};

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        container: {
            flexDirection: "row",
            gap: spacing.small,
            alignItems: "flex-end",
            paddingVertical: spacing.small,
            paddingHorizontal: spacing.pageHorizontal,
        },
        pressed: {
            opacity: 0.5,
        },
    });

SectionHeading.displayName = "SectionHeading";
