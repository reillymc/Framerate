import type { FC } from "react";
import { useLocalSearchParams } from "expo-router";
import { Action } from "@reillymc/react-native-components/actions";
import { usePalette } from "@reillymc/react-native-components/theme";

import {
    ErrorState,
    PageEmptyState,
    PosterSectionListSkeleton,
    ScreenLayout,
} from "@/components";
import {
    SectionedMovieEntryList,
    useDeleteMovieWatchlistEntry,
    useMovieWatchlist,
} from "@/modules/movieWatchlist";
import { getErrorSummary } from "@/services/errors";

const Watchlist: FC = () => {
    const { jumpToDate } = useLocalSearchParams<{ jumpToDate?: string }>();

    const palette = usePalette();
    const {
        data: watchlist,
        error,
        isError,
        isLoading,
        isRefetching,
        refetch,
    } = useMovieWatchlist();
    const { mutate: deleteEntry } = useDeleteMovieWatchlistEntry();

    return (
        <ScreenLayout
            options={{
                title: watchlist?.name ?? "Watchlist",
                headerLargeTitleEnabled: !isLoading,
                headerTransparent: false,
                headerShadowVisible: false,
                headerStyle: {
                    backgroundColor: palette.color.background,
                },
                scrollEdgeEffects: {
                    top: "hidden",
                },
            }}
            isLoading={isLoading}
            loading={<PosterSectionListSkeleton />}
            isErrored={isError}
            errored={
                <ErrorState
                    message={getErrorSummary(error)}
                    onRetry={() => void refetch()}
                />
            }
            isEmpty={!watchlist?.entries?.length}
            empty={
                <PageEmptyState
                    heading="No movies on watchlist"
                    action={
                        <Action
                            label="Refresh"
                            onPress={() => void refetch()}
                        />
                    }
                />
            }
        >
            <SectionedMovieEntryList
                key={jumpToDate ?? ""}
                entries={watchlist?.entries ?? []}
                jumpToDate={jumpToDate ? new Date(jumpToDate) : undefined}
                isRefreshing={isRefetching}
                onRefresh={() => void refetch()}
                onDeleteEntry={(movieId) => deleteEntry({ movieId })}
            />
        </ScreenLayout>
    );
};

export default Watchlist;
