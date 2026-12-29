import { View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";
import {
    Divider,
    Tag,
    TagIcon,
} from "@reillymc/react-native-components/display";
import type { ValueItem } from "@reillymc/react-native-components/forms";
import {
    MenuButton,
    MenuButtonItem,
} from "@reillymc/react-native-components/overlays";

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

const DropdownButton = ({ label }: { label: string }) => (
    <Tag
        label={label}
        tone="light"
        icon={<TagIcon iconSet={Octicons} iconName="chevron-down" />}
    />
);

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
                    <MenuButton
                        key={filter.key}
                        accessibilityLabel={filter.accessibilityLabel}
                        trigger={<DropdownButton label={filter.label} />}
                    >
                        {filter.options.map((option) => (
                            <MenuButtonItem
                                key={option.key}
                                label={option.label}
                                selected={option.selected}
                                onPress={option.onPress}
                            />
                        ))}
                    </MenuButton>
                ))}
            </View>
            <MenuButton
                accessibilityLabel="Sort and order reviews"
                trigger={
                    <IconAction
                        iconSet={Octicons}
                        iconName="arrow-switch"
                        style={[styles.sortIcon, styles.sortTrigger]}
                    />
                }
            >
                {orderOptions.map(({ value, label }) => (
                    <MenuButtonItem
                        key={`order-${value}`}
                        label={label}
                        selected={order === value}
                        onPress={() => onChangeOrder(value)}
                    />
                ))}
                <Divider key="separator" />
                {SortOptions.map(({ value, label }) => (
                    <MenuButtonItem
                        key={`sort-${value}`}
                        label={label}
                        selected={sort === value}
                        onPress={() => onChangeSort(value)}
                    />
                ))}
            </MenuButton>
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
