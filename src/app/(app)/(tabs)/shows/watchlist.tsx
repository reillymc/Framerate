import type { FC } from "react";
import { Action } from "@reillymc/react-native-components/actions";
import { usePalette } from "@reillymc/react-native-components/theme";

import {
    ErrorState,
    PageEmptyState,
    PosterSectionListSkeleton,
    ScreenLayout,
} from "@/components";
import {
    SectionedShowEntryList,
    useDeleteShowWatchlistEntry,
    useShowWatchlist,
} from "@/modules/showWatchlist";
import { getErrorSummary } from "@/services/errors";

const Watchlist: FC = () => {
    const palette = usePalette();
    const {
        data: watchlist,
        error,
        isError,
        isLoading,
        isRefetching,
        refetch,
    } = useShowWatchlist();
    const { mutate: deleteEntry } = useDeleteShowWatchlistEntry();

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
                    heading="No shows on watchlist"
                    action={
                        <Action
                            label="Refresh"
                            onPress={() => void refetch()}
                        />
                    }
                />
            }
        >
            <SectionedShowEntryList
                entries={watchlist?.entries ?? []}
                isRefreshing={isRefetching}
                onRefresh={() => void refetch()}
                onDeleteEntry={(showId) => deleteEntry({ showId })}
            />
        </ScreenLayout>
    );
};

export default Watchlist;
