import type { FC } from "react";
import { View } from "react-native";

import { PosterCardListSkeleton } from "./posterCardListSkeleton";
import { PosterListHeaderSkeleton } from "./posterListHeaderSkeleton";

interface PosterSectionListSkeletonProps {
    rows?: number;
}

export const PosterSectionListSkeleton: FC<PosterSectionListSkeletonProps> = ({
    rows,
}) => (
    <View style={{ width: "100%" }}>
        <PosterListHeaderSkeleton />
        <PosterCardListSkeleton rows={rows} />
    </View>
);
