import type { FC } from "react";
import { Link, Stack, useRouter } from "expo-router";

import { EmptyState, ScreenLayout } from "@/components";
import {
    SectionedShowEntryList,
    useDeleteShowWatchlistEntry,
    useShowWatchlist,
} from "@/modules/showWatchlist";

const Watchlist: FC = () => {
    const router = useRouter();
    const { data: watchlist, isLoading, refetch } = useShowWatchlist();
    const { mutate: deleteEntry } = useDeleteShowWatchlistEntry();

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: watchlist?.name ?? "Loading...",
                        scrollEdgeEffects: {
                            top: "hard",
                        },
                    }}
                />
            }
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
                        <Link.Trigger>{children}</Link.Trigger>
                    </Link>
                )}
                onRefresh={refetch}
            />
        </ScreenLayout>
    );
};

export default Watchlist;
