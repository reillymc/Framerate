import type { FC } from "react";
import { FlatList, Platform } from "react-native";
import { Action } from "@reillymc/react-native-components/actions";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { ErrorState, PosterRowSkeleton } from "@/components";
import { usePosterDimensions } from "@/hooks";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { Movie } from "../models";
import { MoviePosterLink } from "./moviePosterLink";

interface PopularMoviesCarouselProps {
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    movies: Movie[] | undefined;
    excludeIds: ReadonlySet<number>;
    onRetry: () => void;
    onToggleWatchlist: (movie: Pick<Movie, "id">) => void;
}

export const PopularMoviesCarousel: FC<PopularMoviesCarouselProps> = ({
    error,
    isError,
    isLoading,
    movies,
    onRetry,
    onToggleWatchlist,
    excludeIds,
}) => {
    const styles = useStyles(createStyles);
    const browsePoster = usePosterDimensions({
        size: "large",
        teaseSpacing: true,
    });
    const filteredMovies = movies?.filter(({ id }) => !excludeIds.has(id));

    if (isLoading) {
        return <PosterRowSkeleton size="large" teaseSpacing />;
    }

    if (isError && !movies?.length) {
        return (
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        );
    }

    if (!filteredMovies?.length) {
        return (
            <EmptyState
                heading="No popular movies available"
                action={<Action label="Refresh" onPress={onRetry} />}
            />
        );
    }

    return (
        <FlatList
            data={filteredMovies}
            horizontal
            style={styles.posterList}
            contentContainerStyle={styles.pageElement}
            snapToAlignment="start"
            showsHorizontalScrollIndicator={Platform.OS === "web"}
            scrollIndicatorInsets={{ left: 20, right: 20 }}
            decelerationRate="fast"
            snapToInterval={browsePoster.interval}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <MoviePosterLink
                    movie={item}
                    posterConfiguration={browsePoster.configuration}
                    isOnWatchlist={false}
                    onToggleWatchlist={onToggleWatchlist}
                />
            )}
        />
    );
};

const createStyles = defineStyles(({ appTheme }) => ({
    pageElement: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    posterList: {
        overflow: "visible",
    },
}));
