import type { FC } from "react";
import { Link, useRouter } from "expo-router";
import { usePalette } from "@reillymc/react-native-components/theme";

import { EmptyState, ScreenLayout } from "@/components";
import {
    SectionedShowEntryList,
    useDeleteShowWatchlistEntry,
    useShowWatchlist,
} from "@/modules/showWatchlist";

const Watchlist: FC = () => {
    const router = useRouter();
    const palette = usePalette();
    const { data: watchlist, isLoading, refetch } = useShowWatchlist();
    const { mutate: deleteEntry } = useDeleteShowWatchlistEntry();

    return (
        <ScreenLayout
            options={{
                title: watchlist?.name ?? "Loading...",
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
            isEmpty={!watchlist?.entries?.length}
            empty={<EmptyState heading="No shows on watchlist" />}
            loading={<EmptyState heading="Loading..." />}
        >
            <SectionedShowEntryList
                entries={watchlist?.entries ?? []}
                onDeleteEntry={(showId) => deleteEntry({ showId })}
                renderItem={({ item, children }) => (
                    <Link
                        href={{
                            pathname: "/shows/[showId]",
                            params: { showId: item.showId },
                        }}
                        asChild
                    >
                        <Link.Trigger>{children}</Link.Trigger>
                        <Link.Preview />
                        <Link.Menu title="Menu">
                            <Link.MenuAction
                                title="Add Watch"
                                onPress={() =>
                                    router.push({
                                        pathname: "/shows/[showId]/watches/new",
                                        params: { showId: item.showId },
                                    })
                                }
                                icon="plus"
                            />
                            <Link.MenuAction
                                title="Remove from Watchlist"
                                onPress={() =>
                                    deleteEntry({
                                        showId: item.showId,
                                    })
                                }
                                icon="eye.slash"
                            />
                        </Link.Menu>
                    </Link>
                )}
                onRefresh={refetch}
            />
        </ScreenLayout>
    );
};

export default Watchlist;
