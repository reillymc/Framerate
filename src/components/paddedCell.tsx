import type { ComponentProps } from "react";
import { type FlatListProps, View } from "react-native";

import { defineStyles, useStyles } from "@/theme";

type CellRendererProps<ItemT> = ComponentProps<
    NonNullable<FlatListProps<ItemT>["CellRendererComponent"]>
>;

export const PaddedCell = <ItemT,>({
    children,
    cellKey,
    onLayout,
}: CellRendererProps<ItemT>) => {
    const styles = useStyles(createStyles);

    return (
        <View key={cellKey} onLayout={onLayout} style={styles.pageElement}>
            {children}
        </View>
    );
};

const createStyles = defineStyles(({ appTheme }) => ({
    pageElement: {
        paddingHorizontal: appTheme.page.horizontal,
    },
}));
