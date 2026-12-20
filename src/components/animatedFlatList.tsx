// biome-ignore-all lint/suspicious/noExplicitAny: anys required for now in type definitions
import {
    type ComponentProps,
    type FC,
    type ForwardedRef,
    useMemo,
} from "react";
import { FlatList, type FlatListProps, StyleSheet } from "react-native";
import Animated, {
    type ILayoutAnimationBuilder,
    type StyleProps,
} from "react-native-reanimated";

const AnimatedFlatListBase = Animated.createAnimatedComponent(FlatList);

export type CellRendererProps<ItemT> = ComponentProps<
    NonNullable<FlatListProps<ItemT>["CellRendererComponent"]>
>;

type AnimatedFlatListBaseProps = CellRendererProps<any> & {
    inverted?: boolean;
    horizontal?: boolean;
};

const createCellRenderer = (
    itemLayoutAnimation?: any,
    cellStyle?: StyleProps,
    cellGen?: (props: CellRendererProps<any>) => StyleProps,
) => {
    const cellRenderer = (props: AnimatedFlatListBaseProps) => {
        return (
            <Animated.View
                layout={itemLayoutAnimation}
                onLayout={props.onLayout}
                style={[cellGen?.(props), cellStyle]}
            >
                {props.children}
            </Animated.View>
        );
    };

    return cellRenderer;
};

export interface AnimatedFlatListProps<ItemT> extends FlatListProps<ItemT> {
    itemLayoutAnimation?: ILayoutAnimationBuilder;
    ref: ForwardedRef<FlatList>;
    cellStyle?: (props: CellRendererProps<ItemT>) => StyleProps;
}

/**
 * Custom implementation of Animated.FlatList which supports CellRendererComponent styling.
 */
export const AnimatedFlatList: FC<AnimatedFlatListProps<any>> = (props) => {
    const {
        itemLayoutAnimation,
        cellStyle: cellStyleFromProps,
        ...restProps
    } = props;

    const cellStyle = restProps?.inverted
        ? restProps?.horizontal
            ? styles.horizontallyInverted
            : styles.verticallyInverted
        : undefined;

    const cellRenderer = useMemo(
        () =>
            createCellRenderer(
                itemLayoutAnimation,
                cellStyle,
                cellStyleFromProps,
            ),
        [cellStyle, cellStyleFromProps, itemLayoutAnimation],
    );

    return (
        <AnimatedFlatListBase
            {...restProps}
            CellRendererComponent={cellRenderer}
        />
    );
};

const styles = StyleSheet.create({
    verticallyInverted: { transform: [{ scaleY: -1 }] },
    horizontallyInverted: { transform: [{ scaleX: -1 }] },
});
