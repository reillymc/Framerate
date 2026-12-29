import type { FC } from "react";
import { RefreshControl, View } from "react-native";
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
import { RatingHistoryChart, ReviewTimelineItem } from "@/modules/review";
import {
    ShowDetails,
    useRecordRecentShowSearch,
    useShow,
} from "@/modules/show";
import {
    useDeleteShowCollectionEntry,
    useFilteredShowCollections,
    useSaveShowCollectionEntry,
} from "@/modules/showCollection";
import { useShowReviews } from "@/modules/showReview";
import {
    useDeleteShowWatchlistEntry,
    useSaveShowWatchlistEntry,
    useShowWatchlistEntry,
} from "@/modules/showWatchlist";
import { useCurrentUserConfig } from "@/modules/user";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const Show: FC = () => {
    const { showId: showIdParam, referrer } = useLocalSearchParams<{
        showId: string;
        referrer?: string;
    }>();

    const parsedShowId = showIdParam
        ? Number.parseInt(showIdParam, 10)
        : Number.NaN;
    const showId =
        Number.isSafeInteger(parsedShowId) && parsedShowId > 0
            ? parsedShowId
            : undefined;

    const router = useRouter();

    const {
        data: show,
        error: showError,
        isError: isShowError,
        isFetching: isShowFetching,
        isLoading: isShowDataLoading,
        isPlaceholderData: isShowPlaceholderData,
        refetch: refetchShow,
    } = useShow(showId);
    const isShowLoading =
        isShowDataLoading || (isShowPlaceholderData && isShowFetching);
    useRecordRecentShowSearch(show, referrer === SEARCH_REFERRER);
    const { configuration } = useCurrentUserConfig();
    const { data: clientConfig } = useClientConfig();
    const { data: reviews, refetch } = useShowReviews(showId);
    const { data: watchlistEntry } = useShowWatchlistEntry(showId);
    const { mutate: deleteWatchlistEntry } = useDeleteShowWatchlistEntry();
    const { mutate: saveWatchlistEntry } = useSaveShowWatchlistEntry();
    const { mutate: saveCollectionEntry } = useSaveShowCollectionEntry();
    const { mutate: removeCollectionEntry } = useDeleteShowCollectionEntry();
    const { collectionsContainingShow, collectionsNotContainingShow } =
        useFilteredShowCollections(showId);

    const reviewList = reviews?.pages.flat().filter(Undefined) ?? [];
    const cast = show?.credits?.cast.map(
        ({ id, name, roles, profilePath }) => ({
            id,
            imageUri: profilePath,
            heading: name,
            subHeading: roles?.map((role) => role.character).join(", "),
        }),
    );

    const styles = useStyles(createStyles);

    if (!showId) {
        return <Redirect href="/shows" />;
    }

    return (
        <ScreenLayout
            options={{
                title: show?.name ?? "",
                headerLargeTitleEnabled: false,
                headerRight: () => (
                    <MediaHeaderButtons
                        onWatchlist={!!watchlistEntry}
                        onAddReview={() => {
                            router.push({
                                pathname: "/shows/[showId]/watches/new",
                                params: { showId },
                            });
                        }}
                        onToggleWatchlist={() => {
                            if (watchlistEntry) {
                                deleteWatchlistEntry({ showId });
                                return;
                            }

                            saveWatchlistEntry({ showId });
                        }}
                    />
                ),
            }}
            isErrored={isShowError}
            errored={
                <ErrorState
                    message={getErrorSummary(showError)}
                    onRetry={() => void refetchShow()}
                />
            }
            isEmpty={!(show || isShowLoading)}
            empty={<PageEmptyState heading="Show not found" />}
        >
            <ParallaxScrollView
                headerImage={
                    isShowLoading && !show?.backdropPath ? (
                        <BackdropSkeleton />
                    ) : (
                        <TmdbImage type="backdrop" path={show?.backdropPath} />
                    )
                }
                contentContainerStyle={styles.container}
                scrollIndicatorInsets={{ top: 330 }}
                refreshControl={
                    <RefreshControl
                        refreshing={false}
                        onRefresh={() => {
                            void refetch();
                        }}
                    />
                }
            >
                <ShowDetails isLoading={isShowLoading} show={show}>
                    <CollectionAssociationList
                        associatedCollections={collectionsContainingShow}
                        unassociatedCollections={collectionsNotContainingShow}
                        getCollectionHref={(collectionId) => ({
                            pathname: "/shows/collections/[collectionId]",
                            params: { collectionId },
                        })}
                        onSaveToCollection={(collectionId) => {
                            if (!showId) return;
                            saveCollectionEntry({ collectionId, showId });
                        }}
                        onRemoveFromCollection={(collectionId) => {
                            if (!showId) return;
                            removeCollectionEntry({ collectionId, showId });
                        }}
                    />
                    {!!reviewList?.length && (
                        <View style={styles.element}>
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
                                        starCount={
                                            configuration.ratings.starCount
                                        }
                                        review={item}
                                        hideTimeline={
                                            index === reviewList.length - 1
                                        }
                                        onPress={() =>
                                            router.push({
                                                pathname:
                                                    "/shows/watches/[reviewId]",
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
                </ShowDetails>
                <CastList cast={cast} isLoading={isShowLoading} />

                <MediaLinks
                    mediaExternalLinks={clientConfig?.mediaExternalLinks}
                    mediaType={MediaType.Show}
                    tmdbId={show?.id}
                    imdbId={show?.externalIds?.imdbId}
                />
            </ParallaxScrollView>
        </ScreenLayout>
    );
};

export default Show;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom,
        backgroundColor: palette.color.background,
        borderRadius: palette.border.radius.loose,
    },
    list: {
        marginTop: palette.spacing.large,
    },
    element: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    section: {
        marginTop: palette.spacing.large,
    },
}));
