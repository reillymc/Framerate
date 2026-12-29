import type { FC } from "react";
import { Action } from "@reillymc/react-native-components/actions";

import {
    ErrorState,
    PageEmptyState,
    PosterGrid,
    PosterGridSkeleton,
    ScreenLayout,
} from "@/components";
import { type Show, ShowPosterLink, usePopularShows } from "@/modules/show";
import {
    useDeleteShowWatchlistEntry,
    useSaveShowWatchlistEntry,
    useShowWatchlist,
} from "@/modules/showWatchlist";
import { getErrorSummary } from "@/services/errors";

const Browse: FC = () => {
    const {
        data: shows,
        error,
        isError,
        isLoading,
        isRefetching,
        refetch,
    } = usePopularShows();
    const { data: watchlist } = useShowWatchlist();
    const watchlistIds = new Set(
        watchlist?.entries?.map(({ showId }) => showId) ?? [],
    );
    const { mutate: saveEntry } = useSaveShowWatchlistEntry();
    const { mutate: deleteEntry } = useDeleteShowWatchlistEntry();

    const toggleWatchlist = (show: Show) => {
        if (watchlistIds.has(show.id)) {
            deleteEntry({ showId: show.id });
            return;
        }

        saveEntry({ showId: show.id });
    };

    return (
        <ScreenLayout
            options={{ title: "Popular Shows" }}
            isLoading={isLoading}
            loading={<PosterGridSkeleton />}
            isErrored={isError}
            errored={
                <ErrorState
                    message={getErrorSummary(error)}
                    onRetry={() => void refetch()}
                />
            }
            isEmpty={!shows?.length}
            empty={
                <PageEmptyState
                    heading="No popular shows available"
                    action={
                        <Action
                            label="Refresh"
                            onPress={() => void refetch()}
                        />
                    }
                />
            }
        >
            <PosterGrid
                data={shows ?? []}
                size="medium"
                isRefreshing={isRefetching}
                onRefresh={() => void refetch()}
                keyExtractor={(show) => show.id.toString()}
                renderItem={(show, posterConfiguration) => (
                    <ShowPosterLink
                        show={show}
                        posterConfiguration={posterConfiguration}
                        isOnWatchlist={watchlistIds.has(show.id)}
                        onToggleWatchlist={toggleWatchlist}
                    />
                )}
            />
        </ScreenLayout>
    );
};

export default Browse;
