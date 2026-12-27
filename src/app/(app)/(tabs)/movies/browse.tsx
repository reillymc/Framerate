import type { FC } from "react";
import { FlatList } from "react-native";
import { Link, useRouter } from "expo-router";

import { Poster, ScreenLayout } from "@/components";
import { PaddedCell } from "@/components/paddedCell";
import { usePosterDimensions } from "@/hooks";
import { usePopularMovies } from "@/modules/movie";
import {
    useDeleteMovieWatchlistEntry,
    useMovieWatchlist,
    useSaveMovieWatchlistEntry,
} from "@/modules/movieWatchlist";
import { defineStyles, useStyles } from "@/theme";

const Browse: FC = () => {
    const router = useRouter();
    const { data: movies } = usePopularMovies();
    const { data: watchlist } = useMovieWatchlist();
    const watchlistIds = new Set(
        watchlist?.entries?.map(({ movieId }) => movieId) ?? [],
    );
    const { mutate: saveEntry } = useSaveMovieWatchlistEntry();
    const { mutate: deleteEntry } = useDeleteMovieWatchlistEntry();

    const { displayCount, configuration } = usePosterDimensions({
        size: "medium",
    });

    const styles = useStyles(createStyles);

    return (
        <ScreenLayout options={{ title: "Popular Movies" }}>
            <FlatList
                data={movies}
                contentInsetAdjustmentBehavior="automatic"
                contentContainerStyle={styles.list}
                CellRendererComponent={PaddedCell}
                key={displayCount}
                numColumns={displayCount}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => {
                    const onWatchlist = watchlistIds.has(item.id);

                    return (
                        <Link
                            href={{
                                pathname: "/movies/[movieId]",
                                params: { movieId: item.id },
                            }}
                            asChild
                        >
                            <Link.Menu title={item.title}>
                                <Link.MenuAction
                                    title="Add Watch"
                                    onPress={() =>
                                        router.push({
                                            pathname:
                                                "/movies/[movieId]/watches/new",
                                            params: {
                                                movieId: item.id,
                                            },
                                        })
                                    }
                                    icon="plus"
                                />
                                <Link.MenuAction
                                    title={
                                        onWatchlist
                                            ? "Remove from Watchlist"
                                            : "Add to Watchlist"
                                    }
                                    onPress={() =>
                                        onWatchlist
                                            ? deleteEntry({ movieId: item.id })
                                            : saveEntry({ movieId: item.id })
                                    }
                                    icon={onWatchlist ? "eye.slash" : "eye"}
                                />
                            </Link.Menu>
                            <Link.Trigger>
                                <Poster
                                    key={item.id}
                                    heading={item.title}
                                    {...configuration}
                                    asLink
                                    imageUri={item.posterPath}
                                />
                            </Link.Trigger>
                            <Link.Preview />
                        </Link>
                    );
                }}
            />
        </ScreenLayout>
    );
};

export default Browse;

const createStyles = defineStyles(({ palette }) => ({
    list: {
        paddingTop: palette.spacing.medium,
        paddingBottom: palette.spacing.large,
    },
}));
