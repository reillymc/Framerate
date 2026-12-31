import type { FC } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import { ListItemSkeleton } from "./listItemSkeleton";
import { PageSkeletonContainer } from "./pageSkeletonContainer";

interface ListItemListSkeletonProps {
    contentContainerStyle?: StyleProp<ViewStyle>;
    rows?: number;
    description?: boolean;
}

export const ListItemListSkeleton: FC<ListItemListSkeletonProps> = ({
    contentContainerStyle,
    description = false,
    rows = 6,
}) => {
    const rowKeys = Array.from({ length: rows }, (_, index) => `row-${index}`);

    return (
        <PageSkeletonContainer contentContainerStyle={contentContainerStyle}>
            {rowKeys.map((key) => (
                <ListItemSkeleton key={key} description={description} />
            ))}
        </PageSkeletonContainer>
    );
};
