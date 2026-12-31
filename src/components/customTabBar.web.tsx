import type { FC } from "react";
import { Pressable, View } from "react-native";
import type { Tabs } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";

import { NAVIGATION_BAR_HEIGHT, WEB_PAGE_MAX_WIDTH } from "@/constants/layout";
import { defineStyles, useStyles } from "@/theme";

type CustomTabBarProps = Parameters<
    NonNullable<Parameters<typeof Tabs>[0]["tabBar"]>
>[0];

export const CustomTabBar: FC<CustomTabBarProps> = ({
    state,
    descriptors,
    emitter,
    navigateToTab,
}) => {
    const styles = useStyles(createStyles);

    return (
        <View pointerEvents="box-none" style={styles.tabBarContainer}>
            <View pointerEvents="box-none" style={styles.tabBar}>
                {state.routes.map((route, index) => {
                    const options = descriptors[route.key]?.options;
                    const label =
                        typeof options?.tabBarLabel === "string"
                            ? options.tabBarLabel
                            : undefined;

                    if (!label) return null;

                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = emitter.emit({
                            type: "tabPress",
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!(isFocused || event.defaultPrevented)) {
                            navigateToTab(route.key);
                        }
                    };

                    const onLongPress = () => {
                        emitter.emit({
                            type: "tabLongPress",
                            target: route.key,
                        });
                    };

                    return (
                        <Pressable
                            key={route.key}
                            accessibilityRole="button"
                            accessibilityState={
                                isFocused ? { selected: true } : undefined
                            }
                            accessibilityLabel={
                                options?.tabBarAccessibilityLabel
                            }
                            onPress={onPress}
                            onLongPress={onLongPress}
                            style={({ pressed }) => ({
                                opacity: pressed ? 0.5 : 1,
                            })}
                        >
                            <Text
                                variant="heading"
                                style={
                                    isFocused
                                        ? styles.tabLabelFocussed
                                        : undefined
                                }
                            >
                                {label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    tabBarContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: NAVIGATION_BAR_HEIGHT,
        alignItems: "center",
    },
    tabBar: {
        width: "100%",
        maxWidth: WEB_PAGE_MAX_WIDTH,
        height: NAVIGATION_BAR_HEIGHT,
        paddingTop: palette.spacing.tiny,
        paddingLeft: 290,
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.medium,
    },
    tabLabelFocussed: {
        color: palette.color.primary,
        textDecorationLine: "underline",
        textDecorationStyle: "double",
    },
}));
