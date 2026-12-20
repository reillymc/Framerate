import type { FC } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import type { Tabs } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";

import { NAVIGATION_BAR_HEIGHT } from "@/constants/layout";
import { type AppStylesContext, useStyles } from "@/theme";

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
        <View style={styles.tabBar}>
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
                        accessibilityLabel={options?.tabBarAccessibilityLabel}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={({ pressed }) => ({
                            opacity: pressed ? 0.5 : 1,
                        })}
                    >
                        <Text
                            variant={"heading"}
                            style={
                                isFocused ? styles.tabLabelFocussed : undefined
                            }
                        >
                            {label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
};

const createStyles = ({ appTheme: { color, spacing } }: AppStylesContext) =>
    StyleSheet.create({
        tabBar: {
            position: "absolute",
            left: 290,
            height: NAVIGATION_BAR_HEIGHT,
            paddingTop: spacing.tiny,
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",
            gap: spacing.medium,
        },
        tabLabelFocussed: {
            color: color.primary,
            textDecorationLine: "underline",
            textDecorationStyle: "double",
        },
    });
