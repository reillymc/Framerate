import { View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";
import type { ValueItem } from "@reillymc/react-native-components/forms";

import {
    DropdownButton,
    type WebDropdownItem,
    WebDropdownMenu,
} from "@/components/webDropdown";
import { defineStyles, useStyles } from "@/theme";

import type { ReviewFilter, ReviewOrder, ReviewSort } from "../models";

interface ReviewListHeaderProps {
    filters: ReviewFilter[];
    orderOptions: ValueItem<ReviewOrder>[];
    order: ReviewOrder;
    sort: ReviewSort;
    onChangeOrder: (order: ReviewOrder) => void;
    onChangeSort: (sort: ReviewSort) => void;
}

export const ReviewListHeader = ({
    filters,
    orderOptions,
    order,
    sort,
    onChangeOrder,
    onChangeSort,
}: ReviewListHeaderProps) => {
    const styles = useStyles(createStyles);

    const SortOptions: { value: ReviewSort; label: string }[] = [
        { value: "asc", label: "Ascending" },
        { value: "desc", label: "Descending" },
    ];

    const sortItems: WebDropdownItem[] = [
        ...orderOptions.map(({ value, label }) => ({
            key: `order-${value}`,
            label,
            selected: order === value,
            onSelect: () => onChangeOrder(value),
        })),
        { key: "separator", type: "separator" },
        ...SortOptions.map(({ value, label }) => ({
            key: `sort-${value}`,
            label,
            selected: sort === value,
            onSelect: () => onChangeSort(value),
        })),
    ];

    return (
        <View
            style={[
                styles.pageElement,
                styles.filterList,
                styles.webListHeader,
            ]}
        >
            <View style={styles.webFilterButtons}>
                {filters.map((filter) => (
                    <WebDropdownMenu
                        key={filter.key}
                        accessibilityLabel={filter.accessibilityLabel}
                        trigger={<DropdownButton label={filter.label} />}
                        items={filter.options.map((option) => ({
                            key: option.key,
                            label: option.label,
                            selected: option.selected,
                            onSelect: option.onPress,
                        }))}
                    />
                ))}
            </View>
            <WebDropdownMenu
                accessibilityLabel="Sort and order reviews"
                trigger={
                    <IconAction
                        iconSet={Octicons}
                        iconName="arrow-switch"
                        style={[styles.sortIcon, styles.sortTrigger]}
                    />
                }
                items={sortItems}
            />
        </View>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    pageElement: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    filterList: {
        paddingBottom: palette.spacing.medium,
        gap: palette.spacing.small,
    },
    webListHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    webFilterButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: palette.spacing.small,
    },
    sortIcon: {
        transform: [{ rotateZ: "90deg" }],
    },
    sortTrigger: {
        borderRadius: palette.border.radius.regular,
        padding: palette.spacing.medium + palette.spacing.tiny,
    },
}));
