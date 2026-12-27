import type { FC } from "react";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { usePalette } from "@reillymc/react-native-components/theme";

import { EmptyState, ScreenLayout } from "@/components";
import {
    SectionedMovieEntryList,
    useDeleteMovieWatchlistEntry,
    useMovieWatchlist,
} from "@/modules/movieWatchlist";

const Watchlist: FC = () => {
    const { jumpToDate } = useLocalSearchParams<{ jumpToDate?: string }>();

    const router = useRouter();
    const palette = usePalette();
    const { data: watchlist, isLoading, refetch } = useMovieWatchlist();
    const { mutate: deleteEntry } = useDeleteMovieWatchlistEntry();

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
            empty={<EmptyState heading="No movies on watchlist" />}
            loading={<EmptyState heading="Loading..." />}
        >
            <SectionedMovieEntryList
                entries={watchlist?.entries ?? []}
                jumpToDate={jumpToDate ? new Date(jumpToDate) : undefined}
                onRefresh={refetch}
                onDeleteEntry={(movieId) => deleteEntry({ movieId })}
                renderItem={({ item, children }) => (
                    <Link
                        href={{
                            pathname: "/movies/[movieId]",
                            params: { movieId: item.movieId },
                        }}
                        asChild
                    >
                        <Link.Trigger>{children}</Link.Trigger>
                        <Link.Preview />
                        <Link.Menu title={item.title}>
                            <Link.MenuAction
                                title="Add Watch"
                                onPress={() =>
                                    router.push({
                                        pathname:
                                            "/movies/[movieId]/watches/new",
                                        params: {
                                            movieId: item.movieId,
                                        },
                                    })
                                }
                                icon="plus"
                            />
                            <Link.MenuAction
                                title="Remove from Watchlist"
                                onPress={() =>
                                    deleteEntry({
                                        movieId: item.movieId,
                                    })
                                }
                                icon="eye.slash"
                            />
                        </Link.Menu>
                    </Link>
                )}
            />
        </ScreenLayout>
    );
};

export default Watchlist;
