import type { FC } from "react";
import { Text } from "@reillymc/react-native-components/typography";

import { PageEmptyState } from "@/components";
import { defineStyles, useStyles } from "@/theme";

import type { ReviewFilter } from "../models";

const getSummarySuffix = (filters: ReviewFilter[]) =>
    filters
        .map(({ summaryLabel }) => summaryLabel)
        .filter(Boolean)
        .map((label) => ` ${label}`)
        .join("");

interface ReviewListEmptyStateProps {
    filters: ReviewFilter[];
}

export const ReviewListEmptyState: FC<ReviewListEmptyStateProps> = ({
    filters,
}) => <PageEmptyState heading={`No watches${getSummarySuffix(filters)}`} />;

interface ReviewListSummaryProps {
    count: number | undefined;
    filters: ReviewFilter[];
}

export const ReviewListSummary: FC<ReviewListSummaryProps> = ({
    count,
    filters,
}) => {
    const styles = useStyles(createStyles);

    if (!count) return null;

    return (
        <Text style={styles.pageElement}>
            {count} watch
            {count === 1 ? "" : "es"}
            {getSummarySuffix(filters)}
        </Text>
    );
};

const createStyles = defineStyles(({ appTheme }) => ({
    pageElement: {
        paddingHorizontal: appTheme.page.horizontal,
    },
}));
