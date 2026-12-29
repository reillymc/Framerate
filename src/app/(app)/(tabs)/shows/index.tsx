import { type FC, useRef, useState } from "react";
import type { SearchBarCommands } from "react-native-screens";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Undefined } from "@reillymc/es-utils";
import { IconAction } from "@reillymc/react-native-components/actions";
import { EmptyState } from "@reillymc/react-native-components/feedback";
import { usePalette } from "@reillymc/react-native-components/theme";

import { HeaderIconAction, ScreenLayout, Section } from "@/components";
import { ReviewList } from "@/modules/review";
import {
    PopularShowsCarousel,
    type Show,
    ShowSearchResults,
    usePopularShows,
    useRecentShowSearches,
    useSearchShows,
} from "@/modules/show";
import {
    ShowCollectionsList,
    useShowCollections,
} from "@/modules/showCollection";
import { ShowReviewLink, useShowsReviews } from "@/modules/showReview";
import {
    ShowUpNextList,
    useDeleteShowWatchlistEntry,
    useSaveShowWatchlistEntry,
    useShowWatchlist,
} from "@/modules/showWatchlist";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const Shows: FC = () => {
    const {
        data: reviews,
        error: reviewsError,
        isError: isReviewsError,
        isLoading: isReviewsLoading,
        refetch: refetchReviews,
    } = useShowsReviews();

    const styles = useStyles(createStyles);
    const palette = usePalette();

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
    const {
        data: popularShows,
        error: popularShowsError,
        isError: isPopularShowsError,
        isLoading: isPopularShowsLoading,
        refetch: refetchPopularShows,
    } = usePopularShows();
    const {
        data: watchlist,
        error: watchlistError,
        isError: isWatchlistError,
        isLoading: isWatchlistLoading,
        refetch: refetchWatchlist,
    } = useShowWatchlist();
    const { mutate: saveWatchlistEntry } = useSaveShowWatchlistEntry();
    const { mutate: deleteWatchlistEntry } = useDeleteShowWatchlistEntry();
    const { recentSearches, deleteSearch } = useRecentShowSearches();
    const {
        data: collections = [],
        error: collectionsError,
        isError: isCollectionsError,
        isLoading: isCollectionsLoading,
        refetch: refetchCollections,
    } = useShowCollections();

    const reviewList = reviews?.pages.flat().filter(Undefined) ?? [];

    const watchlistIds = new Set(
        watchlist?.entries?.map(({ showId }) => showId) ?? [],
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
            <ReviewList
                reviews={reviewList}
                isLoading={isReviewsLoading}
                isError={isReviewsError}
                error={reviewsError}
                onRefresh={refetchReviews}
                header={
                    <>
                        <Section title="Watchlist" href="/shows/watchlist">
                            <ShowUpNextList
                                watchlist={watchlist}
                                error={watchlistError}
                                isError={isWatchlistError}
                                isLoading={isWatchlistLoading}
                                onRetry={() => void refetchWatchlist()}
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
                            <PopularShowsCarousel
                                error={popularShowsError}
                                isError={isPopularShowsError}
                                isLoading={isPopularShowsLoading}
                                shows={popularShows}
                                onRetry={() => void refetchPopularShows()}
                                onToggleWatchlist={toggleWatchlist}
                                excludeIds={watchlistIds}
                            />
                        </Section>
                        <Section title="Collections" href="/shows/collections">
                            <ShowCollectionsList
                                collections={collections}
                                error={collectionsError}
                                isError={isCollectionsError}
                                isLoading={isCollectionsLoading}
                                onRetry={() => void refetchCollections()}
                            />
                        </Section>
                        <Section title="My Watches" href="/shows/watches" />
                    </>
                }
                renderItem={({ item }) => (
                    <ShowReviewLink
                        review={item}
                        starCount={configuration.ratings.starCount}
                    />
                )}
                empty={
                    <EmptyState
                        heading="No watches yet"
                        description="To log a watch or save a review, search or pick a show then 'Add Watch'"
                    />
                }
                footer={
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
    reviewFooter: {
        alignSelf: "flex-end",
        paddingHorizontal: appTheme.page.horizontal,
        marginTop: palette.spacing.small,
        marginBottom: appTheme.page.bottom,
    },
}));
