import type { FC } from "react";
import {
    type ColorValue,
    type StyleProp,
    View,
    type ViewStyle,
} from "react-native";
import {
    useComponentThemes,
    usePalette,
} from "@reillymc/react-native-components/theme";

import { TextSkeleton } from "./textSkeleton";

interface ListItemSkeletonProps {
    color?: ColorValue;
    corners?: "rounded" | "square";
    description?: boolean;
    style?: StyleProp<ViewStyle>;
}

export const ListItemSkeleton: FC<ListItemSkeletonProps> = ({
    color,
    corners = "rounded",
    description = false,
    style,
}) => {
    const palette = usePalette();
    const { listItem } = useComponentThemes();

    return (
        <View
            style={[
                {
                    flexDirection: "row",
                    alignItems: "center",
                    gap: listItem.internalGap,
                    backgroundColor: listItem.surface.backgroundColor,
                    borderRadius:
                        corners === "square"
                            ? 0
                            : listItem.surface.borderRadius,
                    paddingTop: listItem.surface.paddingTop,
                    paddingBottom: listItem.surface.paddingBottom,
                    paddingStart: listItem.surface.paddingStart,
                    paddingEnd: listItem.surface.paddingEnd,
                },
                style,
            ]}
        >
            <View
                style={{
                    flex: 1,
                    gap: palette.spacing.small,
                }}
            >
                <TextSkeleton color={color} variant="heading" width="72%" />
                {description && (
                    <TextSkeleton color={color} variant="caption" width="42%" />
                )}
            </View>
        </View>
    );
};
