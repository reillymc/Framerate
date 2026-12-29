import type { FC } from "react";
import { View } from "react-native";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { ErrorState } from "@/components";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { Review } from "../models";
import { RatingHistoryChart } from "./ratingHistoryChart";
import { ReviewTimelineItem } from "./reviewTimelineItem";
import { ReviewTimelineItemSkeleton } from "./reviewTimelineItemSkeleton";

interface ReviewHistoryProps<T extends Review> {
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onPressReview: (review: T) => void;
    onRetry: () => void;
    reviews: T[];
    starCount: number;
}

const skeletonRows = [
    { key: "review-skeleton-1", width: "88%" },
    { key: "review-skeleton-2", width: "72%" },
    { key: "review-skeleton-3", width: "82%" },
] as const;

const ReviewHistorySkeleton: FC = () => {
    const styles = useStyles(createStyles);

    return (
        <View style={[styles.content, styles.list]}>
            {skeletonRows.map(({ key, width }) => (
                <ReviewTimelineItemSkeleton
                    key={key}
                    bodyWidth={width}
                    hideTimeline
                />
            ))}
        </View>
    );
};

export const ReviewHistory = <T extends Review>({
    error,
    isError,
    isLoading,
    reviews,
    starCount,
    onPressReview,
    onRetry,
}: ReviewHistoryProps<T>) => {
    const styles = useStyles(createStyles);

    if (isLoading) {
        return <ReviewHistorySkeleton />;
    }

    if (isError && !reviews.length) {
        return (
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        );
    }

    if (!reviews.length) {
        return (
            <EmptyState
                heading="No watches yet"
                description="Add a watch to see it here"
                style={styles.emptyState}
            />
        );
    }

    return (
        <View style={styles.content}>
            <RatingHistoryChart reviews={reviews} starCount={starCount} />
            <View style={styles.list}>
                {reviews.map((item, index) => (
                    <ReviewTimelineItem
                        key={item.reviewId}
                        starCount={starCount}
                        review={item}
                        hideTimeline={index === reviews.length - 1}
                        onPress={() => onPressReview(item)}
                    />
                ))}
            </View>
        </View>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    content: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    emptyState: {
        marginTop: palette.spacing.large,
    },
    list: {
        marginTop: palette.spacing.large,
    },
}));
