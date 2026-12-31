import type { FC } from "react";
import type {
    ColorValue,
    DimensionValue,
    StyleProp,
    ViewStyle,
} from "react-native";
import {
    useComponentThemes,
    usePalette,
} from "@reillymc/react-native-components/theme";

import { Skeleton } from "./skeleton";

type TextVariant =
    | "display"
    | "title"
    | "heading"
    | "label"
    | "body"
    | "caption";

interface TextSkeletonProps {
    color?: ColorValue;
    variant?: TextVariant;
    width?: DimensionValue;
    style?: StyleProp<ViewStyle>;
}

export const TextSkeleton: FC<TextSkeletonProps> = ({
    color,
    variant = "body",
    width = "100%",
    style,
}) => {
    const palette = usePalette();
    const { text } = useComponentThemes();
    const lineHeight = text.font[variant].size;

    return (
        <Skeleton
            color={color}
            width={width}
            height={lineHeight}
            radius={palette.border.radius.tight}
            style={style}
        />
    );
};
