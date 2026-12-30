import type { ReactElement } from "react";
import type { ListRenderItem } from "react-native";

import { ErrorState, ResponsiveFlatList } from "@/components";
import { PaddedCell } from "@/components/paddedCell";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import { ReviewSummaryCardSkeleton } from "./reviewSummaryCardSkeleton";

type ReviewListRow<T> =
    | { kind: "review"; key: string; review: T }
    | { kind: "skeleton"; key: string };

const createSkeletonRows = (prefix: string): ReviewListRow<never>[] =>
    Array.from({ length: 6 }, (_, index) => ({
        kind: "skeleton",
        key: `${prefix}-${index}`,
    }));

interface ReviewListProps<T> {
    reviews: T[] | undefined;
    header?: ReactElement;
    empty?: ReactElement;
    footer?: ReactElement;
    isLoading?: boolean;
    isRefetching?: boolean;
    isFetchingNextPage?: boolean;
    isFetchNextPageError?: boolean;
    isFetching?: boolean;
    isPaused?: boolean;
    hasNextPage?: boolean;
    isError?: boolean;
    error?: unknown;
    onRefresh: () => void;
    onFetchNextPage?: () => void;
    renderItem: ListRenderItem<T>;
}

export const ReviewList = <T extends { reviewId: string }>({
    reviews,
    header,
    empty,
    footer,
    isLoading = false,
    isRefetching = false,
    isFetchingNextPage = false,
    isFetchNextPageError = false,
    isFetching = false,
    isPaused = false,
    hasNextPage = false,
    isError = false,
    error,
    onRefresh,
    onFetchNextPage,
    renderItem,
}: ReviewListProps<T>) => {
    const styles = useStyles(createStyles);
    const reviewRows: ReviewListRow<T>[] = (reviews ?? []).map((review) => ({
        kind: "review",
        key: review.reviewId,
        review,
    }));
    const rows: ReviewListRow<T>[] = isLoading
        ? createSkeletonRows("skeleton")
        : isFetchingNextPage
          ? [...reviewRows, ...createSkeletonRows("next-skeleton")]
          : reviewRows;
    const onEndReached =
        onFetchNextPage &&
        hasNextPage &&
        !isFetching &&
        !isPaused &&
        !isError &&
        reviews?.length
            ? onFetchNextPage
            : undefined;

    return (
        <ResponsiveFlatList<ReviewListRow<T>>
            data={rows}
            contentInsetAdjustmentBehavior="automatic"
            minColumnWidth={380}
            CellRendererComponent={PaddedCell}
            onRefresh={onRefresh}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            refreshing={isRefetching}
            contentContainerStyle={styles.list}
            ListHeaderComponent={header}
            ListFooterComponent={
                <>
                    {footer}
                    {isError && !isLoading && reviewRows.length > 0 && (
                        <ErrorState
                            variant="inline"
                            message={getErrorSummary(error)}
                            onRetry={
                                isFetchNextPageError && onFetchNextPage
                                    ? onFetchNextPage
                                    : onRefresh
                            }
                        />
                    )}
                </>
            }
            ListEmptyComponent={
                isError ? (
                    <ErrorState
                        variant="inline"
                        message={getErrorSummary(error)}
                        onRetry={onRefresh}
                    />
                ) : (
                    empty
                )
            }
            keyExtractor={({ key }) => key}
            renderItem={(info) => {
                if (info.item.kind === "skeleton") {
                    return <ReviewSummaryCardSkeleton />;
                }

                return renderItem({ ...info, item: info.item.review });
            }}
        />
    );
};

const createStyles = defineStyles(({ palette }) => ({
    list: {
        paddingTop: palette.spacing.medium,
    },
}));
