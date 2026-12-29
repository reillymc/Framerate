import { type FC, useRef, useState } from "react";
import type { SearchBarCommands } from "react-native-screens";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Undefined } from "@reillymc/es-utils";
import { IconAction } from "@reillymc/react-native-components/actions";
import { EmptyState } from "@reillymc/react-native-components/feedback";
import { usePalette } from "@reillymc/react-native-components/theme";

import { HeaderIconAction, ScreenLayout, Section } from "@/components";
import {
    type Movie,
    MovieSearchResults,
    PopularMoviesCarousel,
    usePopularMovies,
    useRecentMovieSearches,
    useSearchMovies,
} from "@/modules/movie";
import {
    MovieCollectionsList,
    useMovieCollections,
} from "@/modules/movieCollection";
import { MovieReviewLink, useMoviesReviews } from "@/modules/movieReview";
import {
    MovieWatchlistOverview,
    useDeleteMovieWatchlistEntry,
    useMovieWatchlist,
    useSaveMovieWatchlistEntry,
} from "@/modules/movieWatchlist";
import { ReviewList } from "@/modules/review";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const Movies: FC = () => {
    const router = useRouter();
    const {
        data: reviews,
        error: reviewsError,
        isError: isReviewsError,
        isLoading: isReviewsLoading,
        refetch: refetchReviews,
    } = useMoviesReviews();

    const styles = useStyles(createStyles);
    const palette = usePalette();

    const { configuration } = useCurrentUserConfig();

    const searchRef = useRef<SearchBarCommands>(null);
    const [searchValue, setSearchValue] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const {
        data: results,
        error: searchError,
        isError: isSearchError,
        isLoading: isLoadingSearch,
        refetch: refetchSearch,
    } = useSearchMovies(searchValue);
    const {
        data: popularMovies,
        error: popularMoviesError,
        isError: isPopularMoviesError,
        isLoading: isPopularMoviesLoading,
        refetch: refetchPopularMovies,
    } = usePopularMovies();
    const {
        data: watchlist,
        error: watchlistError,
        isError: isWatchlistError,
        isLoading: isWatchlistLoading,
        refetch: refetchWatchlist,
    } = useMovieWatchlist();
    const { mutate: saveWatchlistEntry } = useSaveMovieWatchlistEntry();
    const { mutate: deleteWatchlistEntry } = useDeleteMovieWatchlistEntry();
    const { recentSearches, deleteSearch } = useRecentMovieSearches();
    const {
        data: collections = [],
        error: collectionsError,
        isError: isCollectionsError,
        isLoading: isCollectionsLoading,
        refetch: refetchCollections,
    } = useMovieCollections();

    const reviewList = reviews?.pages.flat().filter(Undefined) ?? [];

    const watchlistIds = new Set(
        watchlist?.entries?.map(({ movieId }) => movieId) ?? [],
    );

    const toggleWatchlist = (movie: Pick<Movie, "id">) => {
        if (watchlistIds.has(movie.id)) {
            deleteWatchlistEntry({ movieId: movie.id });
            return;
        }

        saveWatchlistEntry({ movieId: movie.id });
    };

    return (
        <ScreenLayout
            isSearching={isSearching}
            headerSearchValue={searchValue}
            options={{
                title: "Movies",
                headerSearchBarOptions: {
                    ref: searchRef,
                    placeholder: "Search movies",
                    hideWhenScrolling: false,
                    barTintColor: palette.color.inset,
                    tintColor: palette.color.secondary,
                    onChangeText: ({ nativeEvent }) =>
                        setSearchValue(nativeEvent.text),
                    onFocus: () => setIsSearching(true),
                    onCancelButtonPress: () => setIsSearching(false),
                },
                headerRight: () => (
                    <HeaderIconAction
                        accessibilityLabel="Profile"
                        iconSet={Octicons}
                        iconName="person"
                        onPress={() => router.push({ pathname: "/profile" })}
                    />
                ),
            }}
            search={
                <MovieSearchResults
                    error={searchError}
                    isError={isSearchError}
                    isLoading={isLoadingSearch}
                    onDeleteSearchItem={deleteSearch}
                    query={searchValue}
                    recentSearches={recentSearches}
                    results={results}
                    watchlistIds={watchlistIds}
                    onRetry={() => void refetchSearch()}
                    onToggleWatchlist={toggleWatchlist}
                />
            }
        >
            <ReviewList
                reviews={reviewList}
                isLoading={isReviewsLoading}
                isError={isReviewsError}
                error={reviewsError}
                onRefresh={refetchReviews}
                header={
                    <>
                        <Section title="Watchlist" href="/movies/watchlist">
                            <MovieWatchlistOverview
                                entries={watchlist?.entries ?? []}
                                error={watchlistError}
                                isError={isWatchlistError}
                                isLoading={isWatchlistLoading}
                                onRemoveEntry={(movieId) =>
                                    deleteWatchlistEntry({ movieId })
                                }
                                onRetry={() => void refetchWatchlist()}
                            />
                        </Section>
                        <Section title="Popular" href="/movies/browse">
                            <PopularMoviesCarousel
                                error={popularMoviesError}
                                isError={isPopularMoviesError}
                                isLoading={isPopularMoviesLoading}
                                movies={popularMovies}
                                onRetry={() => void refetchPopularMovies()}
                                onToggleWatchlist={toggleWatchlist}
                                excludeIds={watchlistIds}
                            />
                        </Section>
                        <Section title="Collections" href="/movies/collections">
                            <MovieCollectionsList
                                collections={collections}
                                error={collectionsError}
                                isError={isCollectionsError}
                                isLoading={isCollectionsLoading}
                                onRetry={() => void refetchCollections()}
                            />
                        </Section>
                        <Section title="My Watches" href="/movies/watches" />
                    </>
                }
                renderItem={({ item }) => (
                    <MovieReviewLink
                        review={item}
                        starCount={configuration.ratings.starCount}
                    />
                )}
                empty={
                    <EmptyState
                        heading="No watches yet"
                        description="To log a watch, search or pick a movie then 'Add Watch'"
                    />
                }
                footer={
                    reviewList.length ? (
                        <Link href="/movies/watches" asChild>
                            <IconAction
                                iconSet={Octicons}
                                style={styles.reviewFooter}
                                iconName="chevron-right"
                                iconPosition="end"
                                label="All"
                            />
                        </Link>
                    ) : undefined
                }
            />
        </ScreenLayout>
    );
};

export default Movies;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    reviewFooter: {
        alignSelf: "flex-end",
        paddingHorizontal: appTheme.page.horizontal,
        marginTop: palette.spacing.small,
        marginBottom: appTheme.page.bottom,
    },
}));
