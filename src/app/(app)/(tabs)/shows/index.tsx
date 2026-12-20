import { type FC, useRef, useState } from "react";
import { FlatList, Platform, Pressable, ScrollView, View } from "react-native";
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
    PosterCard,
    RecentSearchList,
    ResponsiveFlatList,
    ScreenLayout,
    Section,
} from "@/components";
import { displayYear } from "@/helpers/dateHelper";
import { usePosterDimensions } from "@/hooks";
import { ReviewSummaryCard } from "@/modules/review";
import {
    usePopularShows,
    useRecentShowSearches,
    useSearchShows,
} from "@/modules/show";
import { useShowCollections } from "@/modules/showCollection";
import { useShowReviews } from "@/modules/showReview";
import {
    ShowUpNextList,
    useDeleteShowWatchlistEntry,
    useSaveShowWatchlistEntry,
    useShowWatchlist,
} from "@/modules/showWatchlist";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const Shows: FC = () => {
    const { data: reviews } = useShowReviews();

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
    const { data: results } = useSearchShows(searchValue);
    const { data: popularShows } = usePopularShows();
    const { data: watchlist } = useShowWatchlist();
    const { mutate: saveWatchlistEntry } = useSaveShowWatchlistEntry();
    const { mutate: deleteWatchlistEntry } = useDeleteShowWatchlistEntry();
    const { recentSearches, addSearch, deleteSearch } = useRecentShowSearches();
    const { data: collections = [] } = useShowCollections();

    const reviewList = reviews?.pages.flat().filter(Undefined) ?? [];

    const excludedMediaIds = [
        ...(watchlist?.entries?.map(({ showId }) => showId) ?? []),
        ...reviewList.map(({ show }) => show.id),
    ];

    const filteredPopularShows = popularShows?.filter(
        ({ id }) => !excludedMediaIds.includes(id),
    );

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
                    onSearchButtonPress: ({ nativeEvent }) =>
                        addSearch({ searchValue: nativeEvent.text }),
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
                searchValue ? (
                    <FlatList
                        data={results}
                        keyboardDismissMode="on-drag"
                        renderItem={({ item }) => {
                            const onWatchlist = watchlist?.entries?.some(
                                ({ showId }) => showId === item.id,
                            );

                            if (Platform.OS === "web") {
                                return (
                                    <PosterCard
                                        heading={item.name}
                                        subHeading={displayYear(
                                            item.firstAirDate,
                                        )}
                                        imageUri={item.posterPath}
                                        asLink
                                        onPress={() => {
                                            addSearch({
                                                searchValue: item.name,
                                            });
                                            router.push({
                                                pathname: "/shows/[showId]",
                                                params: { showId: item.id },
                                            });
                                        }}
                                    />
                                );
                            }

                            return (
                                <Link
                                    href={{
                                        pathname: "/shows/[showId]",
                                        params: { showId: item.id },
                                    }}
                                    onPress={() => {
                                        addSearch({
                                            searchValue: item.name,
                                        });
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
                                                    ? deleteWatchlistEntry({
                                                          showId: item.id,
                                                      })
                                                    : saveWatchlistEntry({
                                                          showId: item.id,
                                                      })
                                            }
                                            icon={
                                                onWatchlist
                                                    ? "eye.slash"
                                                    : "eye"
                                            }
                                        />
                                    </Link.Menu>
                                    <Link.Trigger>
                                        <PosterCard
                                            heading={item.name}
                                            subHeading={displayYear(
                                                item.firstAirDate,
                                            )}
                                            imageUri={item.posterPath}
                                            asLink
                                        />
                                    </Link.Trigger>
                                    <Link.Preview />
                                </Link>
                            );
                        }}
                        keyExtractor={(item) => item.id.toString()}
                        contentInsetAdjustmentBehavior="always"
                        keyboardShouldPersistTaps="handled"
                    />
                ) : (
                    <RecentSearchList
                        recentSearches={recentSearches}
                        onDeleteSearchItem={deleteSearch}
                        onPressSearchItem={(item) => {
                            searchRef.current?.setText(item.searchValue);
                            setSearchValue(item.searchValue);
                            addSearch(item);
                        }}
                    />
                )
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
                                    const onWatchlist =
                                        watchlist?.entries?.some(
                                            ({ showId }) => showId === item.id,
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
                CellRendererComponent={({ children, cellKey, onLayout }) => (
                    <View
                        key={cellKey}
                        onLayout={onLayout}
                        style={styles.pageElement}
                    >
                        {children}
                    </View>
                )}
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
