import { useMemo } from "react";
import { type FlatListProps, useWindowDimensions } from "react-native";
import { FlatList } from "react-native-gesture-handler";

import { useAppTheme } from "@/theme";

interface ResponsiveFlatListProps<ItemT>
    extends Omit<FlatListProps<ItemT>, "numColumns"> {
    minColumnWidth: number;
}

export const ResponsiveFlatList = <ItemT,>({
    minColumnWidth,
    ...props
}: ResponsiveFlatListProps<ItemT>) => {
    const { width: screenWidth } = useWindowDimensions();
    const appTheme = useAppTheme();
    const gap = appTheme.page.horizontal / 2;

    const columnCount = useMemo(() => {
        return Math.floor(
            (screenWidth - appTheme.page.horizontal * 2) /
                (minColumnWidth + gap),
        );
    }, [screenWidth, appTheme.page.horizontal, minColumnWidth, gap]);

    return (
        <FlatList
            key={columnCount}
            numColumns={columnCount}
            columnWrapperStyle={columnCount > 1 ? { gap } : undefined}
            {...props}
        />
    );
};
