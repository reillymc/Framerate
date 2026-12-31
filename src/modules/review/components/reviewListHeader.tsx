import { ScrollView } from "react-native";
import { Button, Host, Menu, RNHostView } from "@expo/ui/swift-ui";
import { Tag } from "@reillymc/react-native-components/display";
import type { ValueItem } from "@reillymc/react-native-components/forms";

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

export const ReviewListHeader = ({ filters }: ReviewListHeaderProps) => {
    const styles = useStyles(createStyles);

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.pageElement, styles.filterList]}
        >
            {filters.map((filter) => (
                <Host key={filter.key} matchContents>
                    <Menu
                        label={
                            <RNHostView matchContents>
                                <Tag label={filter.label} tone="light" />
                            </RNHostView>
                        }
                    >
                        {filter.options.map((option) => (
                            <Button
                                key={option.key}
                                label={option.label}
                                onPress={option.onPress}
                                systemImage={
                                    option.selected ? "checkmark" : undefined
                                }
                            />
                        ))}
                    </Menu>
                </Host>
            ))}
        </ScrollView>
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
}));
