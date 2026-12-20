import type { FC } from "react";
import { Platform, Pressable } from "react-native";
import Animated, {
    LinearTransition,
    ZoomInEasyDown,
    ZoomOutEasyDown,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import type { Tabs } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";

import { useColorScheme } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

type CustomTabBarProps = Parameters<
    NonNullable<Parameters<typeof Tabs>[0]["tabBar"]>
>[0] & {
    show: boolean;
};

export const CustomTabBar: FC<CustomTabBarProps> = ({
    state,
    descriptors,
    emitter,
    navigateToTab,
    show,
}) => {
    const { bottom } = useSafeAreaInsets();
    const scheme = useColorScheme();
    const styles = useStyles(createStyles, { bottom });

    if (!show) {
        return null;
    }

    return (
        <Animated.View
            exiting={ZoomOutEasyDown}
            entering={ZoomInEasyDown.springify().mass(0.7)}
            layout={LinearTransition}
            style={styles.tabBar}
        >
            <BlurView
                style={styles.innerContainer}
                intensity={85}
                tint={
                    scheme === "light"
                        ? "systemThickMaterialLight"
                        : "systemThickMaterialDark"
                }
            >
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
                            style={({ pressed }) => [
                                styles.tab,
                                { opacity: pressed ? 0.5 : 1 },
                            ]}
                            hitSlop={{
                                top: 20,
                                bottom: 20,
                                left: 16,
                                right: 16,
                            }}
                        >
                            <Text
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
            </BlurView>
        </Animated.View>
    );
};

const createStyles = defineStyles(
    ({ palette, appTheme, systems }, props: { bottom: number }) => ({
        tabBar: {
            position: "absolute",
            bottom: props.bottom + palette.spacing.small,
            marginLeft: appTheme.page.horizontal / 2,
            marginRight: appTheme.page.horizontal / 2,
            zIndex: 999,
            alignSelf: "center",
            shadowColor: systems.shadow.color,
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.15,
            shadowRadius: 8,
        },
        innerContainer: {
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",
            gap: palette.spacing.large,
            borderRadius: 40,
            overflow: "hidden",
            paddingHorizontal: palette.spacing.large,
            paddingVertical: palette.spacing.small + palette.spacing.tiny,
            backgroundColor:
                Platform.OS === "android" ? palette.color.surface : undefined,
        },
        tab: {
            justifyContent: "center",
            alignItems: "center",
        },
        tabLabelFocussed: {
            color: palette.color.primary,
            fontWeight: "600",
        },
    }),
);
