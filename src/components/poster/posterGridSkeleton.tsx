import type { FC } from "react";
import { FlatList } from "react-native";

import type { PosterSize } from "@/hooks";

import { PaddedCell } from "../paddedCell";
import { usePosterGridLayout } from "./gridLayout";
import { PosterSkeleton } from "./posterSkeleton";

type SkeletonItem = { id: string };

interface PosterGridSkeletonProps {
    size?: PosterSize;
}

export const PosterGridSkeleton: FC<PosterGridSkeletonProps> = ({
    size = "medium",
}) => {
    const { columnCount, contentContainerStyle } = usePosterGridLayout(size);
    const items = Array.from(
        { length: columnCount * 2 },
        (_, index): SkeletonItem => ({ id: `skeleton-${index}` }),
    );

    return (
        <FlatList<SkeletonItem>
            data={items}
            key={columnCount}
            numColumns={columnCount}
            keyExtractor={({ id }) => id}
            renderItem={() => <PosterSkeleton size={size} heading />}
            CellRendererComponent={PaddedCell}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={contentContainerStyle}
            scrollEnabled={false}
        />
    );
};
