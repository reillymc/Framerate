import type { FC } from "react";
import type { DimensionValue, StyleProp, ViewStyle } from "react-native";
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
    variant?: TextVariant;
    width?: DimensionValue;
    style?: StyleProp<ViewStyle>;
}

export const TextSkeleton: FC<TextSkeletonProps> = ({
    variant = "body",
    width = "100%",
    style,
}) => {
    const palette = usePalette();
    const { text } = useComponentThemes();
    const lineHeight = text.font[variant].size;

    return (
        <Skeleton
            width={width}
            height={lineHeight}
            radius={palette.border.radius.tight}
            style={style}
        />
    );
};
