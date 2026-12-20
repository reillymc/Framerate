import type { FC } from "react";
import { Pressable, type StyleProp, View, type ViewStyle } from "react-native";
import { type Href, Link } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Icon } from "@reillymc/react-native-components/icons";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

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
    const palette = usePalette();

    const content = (
        <>
            <Text variant="title">{title}</Text>
            {href && (
                <Icon
                    iconSet={Octicons}
                    iconName="chevron-right"
                    size="large"
                    theme={{ color: palette.color.mutedForeground }}
                />
            )}
        </>
    );

    if (href) {
        return (
            <Link href={href} asChild>
                <Pressable style={styles.pressable}>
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

const createStyles = defineStyles(({ palette, appTheme }) => ({
    pressable: {
        zIndex: 1,
    },
    container: {
        flexDirection: "row",
        gap: palette.spacing.tiny,
        alignItems: "flex-end",
        paddingVertical: palette.spacing.small,
        paddingHorizontal: appTheme.page.horizontal,
    },
    pressed: {
        opacity: 0.5,
    },
}));

SectionHeading.displayName = "SectionHeading";
