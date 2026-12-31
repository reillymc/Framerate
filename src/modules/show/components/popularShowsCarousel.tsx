import type { FC } from "react";
import { FlatList } from "react-native";
import { Action } from "@reillymc/react-native-components/actions";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { ErrorState, PosterRowSkeleton } from "@/components";
import { usePosterDimensions } from "@/hooks";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { Show } from "../models";
import { ShowPosterLink } from "./showPosterLink";

interface PopularShowsCarouselProps {
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onRetry: () => void;
    onToggleWatchlist: (show: Pick<Show, "id">) => void;
    shows: Show[] | undefined;
    excludeIds: ReadonlySet<number>;
}

export const PopularShowsCarousel: FC<PopularShowsCarouselProps> = ({
    error,
    isError,
    isLoading,
    onRetry,
    onToggleWatchlist,
    shows,
    excludeIds,
}) => {
    const styles = useStyles(createStyles);
    const browsePoster = usePosterDimensions({
        size: "medium",
        teaseSpacing: true,
    });
    const filteredShows = shows?.filter(({ id }) => !excludeIds.has(id));

    if (isLoading) {
        return <PosterRowSkeleton size="medium" teaseSpacing />;
    }

    if (isError && !shows?.length) {
        return (
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        );
    }

    if (!filteredShows?.length) {
        return (
            <EmptyState
                heading="No popular shows available"
                action={<Action label="Refresh" onPress={onRetry} />}
            />
        );
    }

    return (
        <FlatList
            data={filteredShows}
            horizontal
            style={styles.posterList}
            contentContainerStyle={styles.pageElement}
            snapToAlignment="start"
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={browsePoster.interval}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <ShowPosterLink
                    show={item}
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
