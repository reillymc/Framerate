import type { FC } from "react";
import { View } from "react-native";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { Undefined } from "@reillymc/es-utils";
import { Text } from "@reillymc/react-native-components/typography";

import {
    BackdropSkeleton,
    ErrorState,
    MediaHeaderButtons,
    MediaLinks,
    PageEmptyState,
    ParallaxScrollView,
    ScreenLayout,
    TmdbImage,
} from "@/components";
import { MediaType } from "@/constants/mediaTypes";
import { SEARCH_REFERRER } from "@/constants/navigation";
import { CastList } from "@/modules/cast";
import { CollectionAssociationList } from "@/modules/collection";
import { useClientConfig } from "@/modules/meta";
import {
    MovieDetails,
    useMovie,
    useRecordRecentMovieSearch,
} from "@/modules/movie";
import {
    useDeleteMovieCollectionEntry,
    useFilteredMovieCollections,
    useSaveMovieCollectionEntry,
} from "@/modules/movieCollection";
import { useMovieReviews } from "@/modules/movieReview";
import {
    useDeleteMovieWatchlistEntry,
    useMovieWatchlistEntry,
    useSaveMovieWatchlistEntry,
} from "@/modules/movieWatchlist";
import { RatingHistoryChart, ReviewTimelineItem } from "@/modules/review";
import { useCurrentUserConfig } from "@/modules/user";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const Movie: FC = () => {
    const { movieId: movieIdParam, referrer } = useLocalSearchParams<{
        movieId: string;
        referrer?: string;
    }>();

    const parsedMovieId = movieIdParam
        ? Number.parseInt(movieIdParam, 10)
        : Number.NaN;
    const movieId =
        Number.isSafeInteger(parsedMovieId) && parsedMovieId > 0
            ? parsedMovieId
            : undefined;

    const {
        data: movie,
        error: movieError,
        isError: isMovieError,
        isFetching: isMovieFetching,
        isLoading: isMovieDataLoading,
        isPlaceholderData: isMoviePlaceholderData,
        refetch: refetchMovie,
    } = useMovie(movieId);
    const isMovieLoading =
        isMovieDataLoading || (isMoviePlaceholderData && isMovieFetching);
    useRecordRecentMovieSearch(movie, referrer === SEARCH_REFERRER);
    const { configuration } = useCurrentUserConfig();
    const { data: clientConfig } = useClientConfig();
    const { data: reviews } = useMovieReviews(movieId);
    const { data: watchlistEntry } = useMovieWatchlistEntry(movieId);
    const { mutate: deleteWatchlistEntry } = useDeleteMovieWatchlistEntry();
    const { mutate: saveWatchlistEntry } = useSaveMovieWatchlistEntry();
    const { mutate: saveCollectionEntry } = useSaveMovieCollectionEntry();
    const { mutate: removeCollectionEntry } = useDeleteMovieCollectionEntry();
    const { collectionsContainingMovie, collectionsNotContainingMovie } =
        useFilteredMovieCollections(movieId);
    const router = useRouter();

    const reviewList = reviews?.pages.flat().filter(Undefined) ?? [];
    const cast = movie?.credits?.cast.map(
        ({ id, name, character, profilePath }) => ({
            id,
            imageUri: profilePath,
            heading: name,
            subHeading: character,
        }),
    );

    const styles = useStyles(createStyles);

    if (!movieId) {
        return <Redirect href="/movies" />;
    }

    return (
        <ScreenLayout
            options={{
                title: movie?.title ?? "",
                headerLargeTitleEnabled: false,
                headerRight: () => (
                    <MediaHeaderButtons
                        onWatchlist={!!watchlistEntry}
                        onAddReview={() => {
                            router.push({
                                pathname: "/movies/[movieId]/watches/new",
                                params: { movieId },
                            });
                        }}
                        onToggleWatchlist={() => {
                            if (watchlistEntry) {
                                deleteWatchlistEntry({ movieId });
                                return;
                            }

                            saveWatchlistEntry({ movieId });
                        }}
                    />
                ),
            }}
            isErrored={isMovieError}
            errored={
                <ErrorState
                    message={getErrorSummary(movieError)}
                    onRetry={() => void refetchMovie()}
                />
            }
            isEmpty={!(movie || isMovieLoading)}
            empty={<PageEmptyState heading="Movie not found" />}
        >
            <ParallaxScrollView
                headerImage={
                    isMovieLoading && !movie?.backdropPath ? (
                        <BackdropSkeleton />
                    ) : (
                        <TmdbImage type="backdrop" path={movie?.backdropPath} />
                    )
                }
                contentContainerStyle={styles.container}
                scrollIndicatorInsets={{ top: 330 }}
            >
                <MovieDetails isLoading={isMovieLoading} movie={movie} />
                <CollectionAssociationList
                    associatedCollections={collectionsContainingMovie}
                    unassociatedCollections={collectionsNotContainingMovie}
                    getCollectionHref={(collectionId) => ({
                        pathname: "/movies/collections/[collectionId]",
                        params: { collectionId },
                    })}
                    onSaveToCollection={(collectionId) => {
                        if (!movieId) return;
                        saveCollectionEntry({ collectionId, movieId });
                    }}
                    onRemoveFromCollection={(collectionId) => {
                        if (!movieId) return;
                        removeCollectionEntry({ collectionId, movieId });
                    }}
                />
                {!!reviewList?.length && (
                    <View style={styles.detailContent}>
                        <Text variant="title" style={styles.section}>
                            Watch History
                        </Text>
                        <RatingHistoryChart
                            reviews={reviewList}
                            starCount={configuration.ratings.starCount}
                        />
                        <View style={styles.list}>
                            {reviewList.map((item, index) => (
                                <ReviewTimelineItem
                                    key={item.reviewId}
                                    starCount={configuration.ratings.starCount}
                                    review={item}
                                    hideTimeline={
                                        index === reviewList.length - 1
                                    }
                                    onPress={() =>
                                        router.push({
                                            pathname:
                                                "/movies/watches/[reviewId]",
                                            params: {
                                                reviewId: item.reviewId,
                                            },
                                        })
                                    }
                                />
                            ))}
                        </View>
                    </View>
                )}
                <CastList cast={cast} isLoading={!isMovieLoading} />
                <MediaLinks
                    mediaExternalLinks={clientConfig?.mediaExternalLinks}
                    mediaType={MediaType.Movie}
                    tmdbId={movie?.id}
                    imdbId={movie?.imdbId}
                />
            </ParallaxScrollView>
        </ScreenLayout>
    );
};

export default Movie;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom,
        backgroundColor: palette.color.background,
        borderRadius: palette.border.radius.loose,
    },
    detailContent: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    list: {
        marginTop: palette.spacing.large,
    },
    section: {
        marginTop: palette.spacing.large,
    },
}));
