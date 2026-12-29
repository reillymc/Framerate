import type { FC } from "react";
import { View } from "react-native";
import Animated, {
    LinearTransition,
    ZoomInLeft,
    ZoomOutLeft,
} from "react-native-reanimated";
import { useRouter } from "expo-router";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { ErrorState, PosterSkeleton } from "@/components";
import { Skeleton } from "@/components/skeleton";
import { usePosterDimensions } from "@/hooks";
import { MovieLink } from "@/modules/movie";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { MovieWatchlistEntry } from "../models";
import { MovieEntriesChart } from "./movieEntriesChart";
import { MovieEntriesSummary } from "./movieEntriesSummary";

interface MovieWatchlistOverviewProps {
    entries: MovieWatchlistEntry[];
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onRemoveEntry: (movieId: number) => void;
    onRetry: () => void;
}

const chartBars = [
    { key: "bar-1", ratio: 0.3 },
    { key: "bar-2", ratio: 0.5 },
    { key: "bar-3", ratio: 0.8 },
    { key: "bar-4", ratio: 0.4 },
    { key: "bar-5", ratio: 0.45 },
    { key: "bar-6", ratio: 0.75 },
];

export const MovieWatchlistOverview: FC<MovieWatchlistOverviewProps> = ({
    entries,
    error,
    isError,
    isLoading,
    onRemoveEntry,
    onRetry,
}) => {
    const router = useRouter();
    const styles = useStyles(createStyles);
    const watchlistPoster = usePosterDimensions({ size: "small" });
    const handlePressDate = (date?: Date) =>
        router.navigate({
            pathname: "/movies/watchlist",
            params: { jumpToDate: date?.toISOString() },
        });

    if (isLoading) {
        return (
            <MovieWatchlistOverviewSkeleton
                posterHeight={watchlistPoster.height}
            />
        );
    }

    if (isError && !entries.length) {
        return (
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        );
    }

    if (!entries.length) {
        return (
            <EmptyState
                heading="No movies on watchlist"
                description="Search or pick a movie to add it to your watchlist"
            />
        );
    }

    return (
        <View style={styles.container}>
            <Animated.View
                entering={ZoomInLeft.springify().mass(0.55)}
                exiting={ZoomOutLeft.springify().mass(0.55)}
                layout={LinearTransition}
                style={styles.item}
            >
                <MovieEntriesSummary
                    posterProperties={watchlistPoster}
                    watchlistEntries={entries}
                    onPressEntry={(item) =>
                        router.push({
                            pathname: "/movies/[movieId]",
                            params: { movieId: item.movieId },
                        })
                    }
                    onPress={handlePressDate}
                    renderItem={({ item, children }) => (
                        <MovieLink
                            movieId={item.movieId}
                            title={item.title}
                            isOnWatchlist
                            onToggleWatchlist={() =>
                                onRemoveEntry(item.movieId)
                            }
                        >
                            {children}
                        </MovieLink>
                    )}
                />
            </Animated.View>
            <MovieEntriesChart
                style={[styles.item, styles.chart]}
                entries={entries}
                onPressDate={handlePressDate}
            />
        </View>
    );
};

interface MovieWatchlistOverviewSkeletonProps {
    posterHeight: number;
}

const MovieWatchlistOverviewSkeleton: FC<
    MovieWatchlistOverviewSkeletonProps
> = ({ posterHeight }) => {
    const styles = useStyles(createStyles);
    const { height } = usePosterDimensions({ size: "small" });

    return (
        <View style={[styles.container, styles.skeletonContainer]}>
            <View style={[styles.item, styles.summarySkeleton]}>
                <Skeleton
                    width={14}
                    height={height - 14}
                    style={styles.leadingSkeleton}
                />
                <PosterSkeleton size="small" removeMargin />
                <Skeleton
                    width={21}
                    height={height - 24}
                    style={styles.stackedSkeleton}
                />
                <Skeleton
                    width={4}
                    height={height - 60}
                    style={styles.trailingSkeleton}
                />
            </View>
            <View style={[styles.item]}>
                <View style={styles.chartSkeleton}>
                    {chartBars.map(({ key, ratio }) => (
                        <Skeleton
                            key={key}
                            width="100%"
                            height={posterHeight * ratio}
                            style={styles.chartBar}
                        />
                    ))}
                </View>
            </View>
        </View>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    absoluteFill: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
    },
    skeletonPreview: {
        opacity: 0.8,
    },
    container: {
        flexDirection: "row",
        marginRight: appTheme.page.horizontal,
    },
    item: {
        width: "50%",
    },
    chart: {
        flex: 1,
        paddingTop: palette.spacing.tiny,
        paddingBottom: palette.spacing.large - palette.spacing.tiny,
    },
    skeletonContainer: {
        paddingBottom: palette.spacing.large,
    },
    summarySkeleton: {
        marginTop: 4,
        flexDirection: "row",
    },
    leadingSkeleton: {
        marginTop: 7,
        marginRight: 6,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
    },
    stackedSkeleton: {
        marginTop: 12,
        marginLeft: 4,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
    },
    trailingSkeleton: {
        marginTop: 30,
        marginLeft: 2,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
    },
    chartSkeleton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 4,
    },
    chartBar: {
        flex: 1,
        borderRadius: 16,
    },
}));
