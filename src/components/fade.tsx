import type { FC } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Canvas, LinearGradient, Rect, vec } from "@shopify/react-native-skia";

import { useColorScheme } from "@/hooks";

type FadeProps = {
    height: number;
    width: number;
    fadeOffset: number;
    direction: "up" | "down" | "left" | "right";
    flip?: boolean;
    color?: string;
    style?: StyleProp<ViewStyle>;
};

const getStartPoint = (
    direction: FadeProps["direction"],
    width: number,
    height: number,
    fadeOffset: number,
) => {
    switch (direction) {
        case "up":
            return vec(0, 0);
        case "down":
            return vec(0, height - fadeOffset);
        case "left":
            return vec(0, 0);
        case "right":
            return vec(width - fadeOffset, 0);
    }
};

const getEndPoint = (
    direction: FadeProps["direction"],
    width: number,
    height: number,
    fadeOffset: number,
) => {
    switch (direction) {
        case "up":
            return vec(0, height - fadeOffset);
        case "down":
            return vec(0, 0);
        case "left":
            return vec(width - fadeOffset, 0);
        case "right":
            return vec(0, width - fadeOffset);
    }
};

export const Fade: FC<FadeProps> = ({
    height,
    width,
    fadeOffset,
    direction,
    color,
    style,
}) => {
    const palette = usePalette();
    const scheme = useColorScheme();

    const gradientColor = color ?? (palette.color.background as string);

    const start = getStartPoint(direction, width, height, fadeOffset);
    const end = getEndPoint(direction, width, height, fadeOffset);

    return (
        <Canvas style={[{ height, width }, style]}>
            <Rect x={0} y={0} width={width} height={height}>
                <LinearGradient
                    start={start}
                    end={end}
                    colors={[
                        scheme === "light"
                            ? `${gradientColor}00`
                            : "transparent",
                        gradientColor,
                    ]}
                />
            </Rect>
        </Canvas>
    );
};
