import type { FC } from "react";
import { Action } from "@reillymc/react-native-components/actions";

import {
    ErrorState,
    PageEmptyState,
    PosterGrid,
    PosterGridSkeleton,
    ScreenLayout,
} from "@/components";
import { type Movie, MoviePosterLink, usePopularMovies } from "@/modules/movie";
import {
    useDeleteMovieWatchlistEntry,
    useMovieWatchlist,
    useSaveMovieWatchlistEntry,
} from "@/modules/movieWatchlist";
import { getErrorSummary } from "@/services/errors";

const Browse: FC = () => {
    const {
        data: movies,
        error,
        isError,
        isLoading,
        isRefetching,
        refetch,
    } = usePopularMovies();
    const { data: watchlist } = useMovieWatchlist();
    const watchlistIds = new Set(
        watchlist?.entries?.map(({ movieId }) => movieId) ?? [],
    );
    const { mutate: saveEntry } = useSaveMovieWatchlistEntry();
    const { mutate: deleteEntry } = useDeleteMovieWatchlistEntry();

    const toggleWatchlist = (movie: Movie) => {
        if (watchlistIds.has(movie.id)) {
            deleteEntry({ movieId: movie.id });
            return;
        }

        saveEntry({ movieId: movie.id });
    };

    return (
        <ScreenLayout
            options={{ title: "Popular Movies" }}
            isLoading={isLoading}
            loading={<PosterGridSkeleton />}
            isErrored={isError}
            errored={
                <ErrorState
                    message={getErrorSummary(error)}
                    onRetry={refetch}
                />
            }
            isEmpty={!!movies?.length}
            empty={
                <PageEmptyState
                    heading="No popular movies available"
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
                data={movies ?? []}
                size="medium"
                isRefreshing={isRefetching}
                onRefresh={refetch}
                keyExtractor={(movie) => movie.id.toString()}
                renderItem={(movie, posterConfiguration) => (
                    <MoviePosterLink
                        movie={movie}
                        posterConfiguration={posterConfiguration}
                        isOnWatchlist={watchlistIds.has(movie.id)}
                        onToggleWatchlist={toggleWatchlist}
                    />
                )}
            />
        </ScreenLayout>
    );
};

export default Browse;
