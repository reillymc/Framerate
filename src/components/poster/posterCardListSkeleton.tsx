import type { FC } from "react";
import { View } from "react-native";

import { PosterCardSkeleton } from "./posterCardSkeleton";

interface PosterCardListSkeletonProps {
    rows?: number;
}

export const PosterCardListSkeleton: FC<PosterCardListSkeletonProps> = ({
    rows = 6,
}) => {
    const rowKeys = Array.from({ length: rows }, (_, index) => `row-${index}`);

    return (
        <View style={{ width: "100%" }}>
            {rowKeys.map((key) => (
                <PosterCardSkeleton key={key} />
            ))}
        </View>
    );
};
