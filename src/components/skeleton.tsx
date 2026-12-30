import { type FC, useEffect } from "react";
import type {
    ColorValue,
    DimensionValue,
    StyleProp,
    ViewStyle,
} from "react-native";
import Animated, {
    cancelAnimation,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import { usePalette } from "@reillymc/react-native-components/theme";

interface SkeletonProps {
    color?: ColorValue;
    width?: DimensionValue;
    height?: DimensionValue;
    radius?: number;
    style?: StyleProp<ViewStyle>;
}

export const Skeleton: FC<SkeletonProps> = ({
    color,
    width = "100%",
    height = 16,
    radius = 6,
    style,
}) => {
    const palette = usePalette();
    const reduceMotion = useReducedMotion();
    const opacity = useSharedValue(0.55);

    useEffect(() => {
        if (reduceMotion) {
            opacity.value = 0.7;
            return;
        }

        opacity.value = withRepeat(
            withTiming(0.9, { duration: 800 }),
            -1,
            true,
        );

        return () => {
            cancelAnimation(opacity);
        };
    }, [opacity, reduceMotion]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <Animated.View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[
                {
                    width,
                    height,
                    borderRadius: radius,
                    backgroundColor: color ?? palette.color.inset,
                },
                animatedStyle,
                style,
            ]}
        />
    );
};
