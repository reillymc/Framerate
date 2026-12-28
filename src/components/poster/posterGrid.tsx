import type { ReactNode } from "react";
import { FlatList, RefreshControl } from "react-native";

import type { PosterProperties, PosterSize } from "@/hooks";

import { PaddedCell } from "../paddedCell";
import { usePosterGridLayout } from "./gridLayout";

interface PosterGridProps<ItemT> {
    data: ItemT[];
    keyExtractor: (item: ItemT) => string;
    renderItem: (
        item: ItemT,
        configuration: PosterProperties["configuration"],
    ) => ReactNode;
    size?: PosterSize;
    isRefreshing?: boolean;
    onRefresh?: () => void;
}

export const PosterGrid = <ItemT,>({
    data,
    keyExtractor,
    renderItem,
    size = "medium",
    isRefreshing = false,
    onRefresh,
}: PosterGridProps<ItemT>) => {
    const { columnCount, configuration, contentContainerStyle } =
        usePosterGridLayout(size);

    return (
        <FlatList<ItemT>
            data={data}
            key={columnCount}
            numColumns={columnCount}
            keyExtractor={keyExtractor}
            renderItem={({ item }) => renderItem(item, configuration)}
            CellRendererComponent={PaddedCell}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={contentContainerStyle}
            refreshControl={
                onRefresh ? (
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={onRefresh}
                    />
                ) : undefined
            }
        />
    );
};
