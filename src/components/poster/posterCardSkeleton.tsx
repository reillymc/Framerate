import type { FC } from "react";
import { View } from "react-native";
import {
    useComponentThemes,
    usePalette,
} from "@reillymc/react-native-components/theme";

import { TextSkeleton } from "../textSkeleton";
import { PosterSkeleton } from "./posterSkeleton";

export const PosterCardSkeleton: FC = () => {
    const palette = usePalette();
    const { listItem } = useComponentThemes();

    return (
        <View
            style={{
                width: "100%",
                flexDirection: "row",
                alignItems: "center",
                gap: listItem.internalGap,
                backgroundColor: palette.color.background,
                paddingTop: listItem.surface.paddingTop,
                paddingBottom: listItem.surface.paddingBottom,
                paddingStart: listItem.surface.paddingStart,
                paddingEnd: listItem.surface.paddingEnd,
            }}
        >
            <PosterSkeleton size="tiny" removeMargin />
            <View
                style={{
                    flex: 1,
                    gap: palette.spacing.tiny,
                }}
            >
                <TextSkeleton variant="heading" width="75%" />
                <TextSkeleton variant="caption" width="42%" />
            </View>
        </View>
    );
};
