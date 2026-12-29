import { type FC, useRef, useState } from "react";
import { FlatList, Pressable, ScrollView } from "react-native";
import type { SearchBarCommands } from "react-native-screens";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Undefined } from "@reillymc/es-utils";
import { IconAction } from "@reillymc/react-native-components/actions";
import { Tag } from "@reillymc/react-native-components/display";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import {
    HeaderIconAction,
    Poster,
    ResponsiveFlatList,
    ScreenLayout,
    Section,
} from "@/components";
import { PaddedCell } from "@/components/paddedCell";
import { usePosterDimensions } from "@/hooks";
import { ReviewSummaryCard } from "@/modules/review";
import {
    type Show,
    ShowSearchResults,
    usePopularShows,
    useRecentShowSearches,
    useSearchShows,
} from "@/modules/show";
import { useShowCollections } from "@/modules/showCollection";
import { useShowsReviews } from "@/modules/showReview";
import {
    ShowUpNextList,
    useDeleteShowWatchlistEntry,
    useSaveShowWatchlistEntry,
    useShowWatchlist,
} from "@/modules/showWatchlist";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const Shows: FC = () => {
    const { data: reviews } = useShowsReviews();

    const styles = useStyles(createStyles);
    const palette = usePalette();
    const browsePoster = usePosterDimensions({
        size: "medium",
        teaseSpacing: true,
    });

    const router = useRouter();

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
    } = useSearchShows(searchValue);
    const { data: popularShows } = usePopularShows();
    const { data: watchlist } = useShowWatchlist();
    const { mutate: saveWatchlistEntry } = useSaveShowWatchlistEntry();
    const { mutate: deleteWatchlistEntry } = useDeleteShowWatchlistEntry();
    const { recentSearches, deleteSearch } = useRecentShowSearches();
    const { data: collections = [] } = useShowCollections();

    const reviewList = reviews?.pages.flat().filter(Undefined) ?? [];

    const excludedMediaIds = new Set([
        ...(watchlist?.entries?.map(({ showId }) => showId) ?? []),
        ...reviewList.map(({ show }) => show.id),
    ]);
    const watchlistIds = new Set(
        watchlist?.entries?.map(({ showId }) => showId) ?? [],
    );

    const filteredPopularShows = popularShows?.filter(
        ({ id }) => !excludedMediaIds.has(id),
    );

    const toggleWatchlist = (show: Pick<Show, "id">) => {
        if (watchlistIds.has(show.id)) {
            deleteWatchlistEntry({ showId: show.id });
            return;
        }

        saveWatchlistEntry({ showId: show.id });
    };

    return (
        <ScreenLayout
            isSearching={isSearching}
            headerSearchValue={searchValue}
            options={{
                title: "Shows",
                headerSearchBarOptions: {
                    ref: searchRef,
                    placeholder: "Search shows",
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
                <ShowSearchResults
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
            <ResponsiveFlatList
                contentInsetAdjustmentBehavior="automatic"
                minColumnWidth={380}
                ListHeaderComponent={
                    <>
                        <Section title="Watchlist" href="/shows/watchlist">
                            <ShowUpNextList
                                watchlist={watchlist}
                                onAddWatch={(entry) =>
                                    router.navigate({
                                        pathname: "/shows/[showId]/watches/new",
                                        params: {
                                            showId: entry.showId,
                                        },
                                    })
                                }
                                onRemoveWatchlist={deleteWatchlistEntry}
                            />
                        </Section>
                        <Section title="Popular" href="/shows/browse">
                            <FlatList
                                data={filteredPopularShows}
                                horizontal
                                style={styles.posterList}
                                contentContainerStyle={styles.pageElement}
                                snapToAlignment="start"
                                showsHorizontalScrollIndicator={false}
                                decelerationRate="fast"
                                snapToInterval={browsePoster.interval}
                                renderItem={({ item }) => {
                                    const onWatchlist = watchlistIds.has(
                                        item.id,
                                    );

                                    return (
                                        <Link
                                            href={{
                                                pathname: "/shows/[showId]",
                                                params: {
                                                    showId: item.id,
                                                },
                                            }}
                                            asChild
                                        >
                                            <Link.Menu title={item.name}>
                                                <Link.MenuAction
                                                    title="Add Watch"
                                                    onPress={() =>
                                                        router.push({
                                                            pathname:
                                                                "/shows/[showId]/watches/new",
                                                            params: {
                                                                showId: item.id,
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
                                                            ? deleteWatchlistEntry(
                                                                  {
                                                                      showId: item.id,
                                                                  },
                                                              )
                                                            : saveWatchlistEntry(
                                                                  {
                                                                      showId: item.id,
                                                                  },
                                                              )
                                                    }
                                                    icon={
                                                        onWatchlist
                                                            ? "eye.slash"
                                                            : "eye"
                                                    }
                                                />
                                            </Link.Menu>
                                            <Link.Trigger>
                                                <Poster
                                                    key={item.id}
                                                    heading={item.name}
                                                    imageUri={item.posterPath}
                                                    {...browsePoster.configuration}
                                                    asLink
                                                />
                                            </Link.Trigger>
                                            <Link.Preview />
                                        </Link>
                                    );
                                }}
                            />
                        </Section>
                        <Section title="Collections" href="/shows/collections">
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.collectionsList}
                            >
                                {collections?.map(({ collectionId, name }) => (
                                    <Pressable
                                        key={collectionId}
                                        onPress={() =>
                                            router.navigate({
                                                pathname:
                                                    "/shows/collections/[collectionId]",
                                                params: {
                                                    collectionId,
                                                },
                                            })
                                        }
                                    >
                                        <Tag label={name} tone="light" />
                                    </Pressable>
                                ))}
                            </ScrollView>
                        </Section>
                        <Section title="My Watches" href="/shows/watches" />
                    </>
                }
                data={reviewList}
                CellRendererComponent={PaddedCell}
                renderItem={({ item }) => (
                    <Link
                        key={item.reviewId}
                        href={{
                            pathname: "/shows/[showId]",
                            params: { showId: item.show.id },
                        }}
                        asChild
                    >
                        <Link.Menu title={item.show.name}>
                            <Link.MenuAction
                                title="Open Watch"
                                onPress={() =>
                                    router.push({
                                        pathname: "/shows/watches/[reviewId]",
                                        params: {
                                            reviewId: item.reviewId,
                                        },
                                    })
                                }
                                icon="book"
                            />
                        </Link.Menu>
                        <Link.Trigger>
                            <ReviewSummaryCard
                                review={item}
                                mediaTitle={item.show.name}
                                mediaDate={item.show.firstAirDate}
                                mediaPosterPath={item.show.posterPath}
                                starCount={configuration.ratings.starCount}
                            />
                        </Link.Trigger>
                        <Link.Preview />
                    </Link>
                )}
                ListEmptyComponent={
                    <Text style={styles.reviewsEmptyMessage}>
                        Nothing here yet. To log a watch or save a review,
                        search or pick a show then 'Add Watch'
                    </Text>
                }
                ListFooterComponent={
                    reviewList.length ? (
                        <Link href="/shows/watches" asChild>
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

export default Shows;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    pageElement: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    posterList: {
        overflow: "visible",
    },
    reviewFooter: {
        alignSelf: "flex-end",
        paddingHorizontal: appTheme.page.horizontal,
        marginBottom: appTheme.page.bottom,
    },
    reviewsEmptyMessage: {
        paddingHorizontal: appTheme.page.horizontal,
        marginBottom: appTheme.page.bottom,
    },
    collectionsList: {
        paddingHorizontal: appTheme.page.horizontal,
        gap: palette.spacing.small,
    },
}));
