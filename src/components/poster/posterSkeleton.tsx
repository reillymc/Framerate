import type { FC } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import type { PosterSize } from "@/hooks";

import { Skeleton } from "../skeleton";
import { TextSkeleton } from "../textSkeleton";
import { PosterScaffold } from "./posterScaffold";

interface PosterSkeletonProps {
    size?: PosterSize;
    teaseSpacing?: boolean;
    removeMargin?: boolean;
    heading?: boolean;
    subHeading?: boolean;
    style?: StyleProp<ViewStyle>;
}

export const PosterSkeleton: FC<PosterSkeletonProps> = ({
    heading = false,
    subHeading = false,
    size = "large",
    ...props
}) => (
    <PosterScaffold
        size={size}
        {...props}
        renderArtwork={({ width, height, radius }) => (
            <Skeleton width={width} height={height} radius={radius} />
        )}
        heading={
            heading ? (
                <TextSkeleton
                    variant={size === "large" ? "heading" : "label"}
                    width="86%"
                />
            ) : undefined
        }
        subHeading={
            subHeading ? (
                <TextSkeleton variant="caption" width="55%" />
            ) : undefined
        }
    />
);
