import type { FunctionComponent, ReactNode } from "react";
import {
    Platform,
    type StyleProp,
    StyleSheet,
    View,
    type ViewStyle,
} from "react-native";
import Animated, {
    Easing,
    ReduceMotion,
    useAnimatedStyle,
    useDerivedValue,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

type CollapsibleDirection = "down" | "up" | "left" | "right";

export interface CollapsiblePanelProps {
    collapsed: boolean | undefined;
    direction?: CollapsibleDirection;
    style?: StyleProp<ViewStyle>;
    header?: ReactNode;
    children?: ReactNode;
}

// TODO: move into RNC and drop custom implementation
export const CollapsiblePanel: FunctionComponent<CollapsiblePanelProps> = ({
    collapsed,
    direction = "down",
    style,
    header,
    children,
}) => {
    const contentHeight = useSharedValue(0);
    const contentWidth = useSharedValue(0);

    const isHorizontal = direction === "left" || direction === "right";

    const derivedSize = useDerivedValue(() =>
        withTiming(
            (isHorizontal ? contentWidth.value : contentHeight.value) *
                Number(!collapsed),
            {
                duration: 300,
                easing: Easing.inOut(Easing.quad),
                reduceMotion: ReduceMotion.System,
            },
        ),
    );
    const bodyStyle = useAnimatedStyle(() =>
        isHorizontal
            ? {
                  width: derivedSize.value,
                  height: contentHeight.value,
              }
            : {
                  height: derivedSize.value,
              },
    );

    const inertProps =
        Platform.OS === "web" && collapsed ? { inert: true } : {};

    const contentStyle = {
        down: styles.contentDown,
        up: styles.contentUp,
        left: styles.contentLeft,
        right: styles.contentRight,
    }[direction];

    return (
        <Animated.View style={style}>
            {header}
            <Animated.View
                {...inertProps}
                accessibilityElementsHidden={Boolean(collapsed)}
                aria-hidden={Boolean(collapsed)}
                importantForAccessibility={
                    collapsed ? "no-hide-descendants" : "auto"
                }
                pointerEvents={collapsed ? "none" : "auto"}
                style={[styles.collapsible, bodyStyle]}
            >
                <View
                    onLayout={(event) => {
                        contentHeight.value = event.nativeEvent.layout.height;
                        if (isHorizontal) {
                            contentWidth.value = event.nativeEvent.layout.width;
                        }
                    }}
                    style={[styles.content, contentStyle]}
                >
                    {children}
                </View>
            </Animated.View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    collapsible: {
        overflow: "hidden",
    },
    content: {
        position: "absolute",
        display: "flex",
    },
    contentDown: {
        width: "100%",
        top: 0,
    },
    contentUp: {
        width: "100%",
        bottom: 0,
    },
    contentLeft: {
        right: 0,
        top: 0,
    },
    contentRight: {
        left: 0,
        top: 0,
    },
});
