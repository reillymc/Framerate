import type { FC } from "react";
import { FlatList } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { Text } from "@reillymc/react-native-components/typography";

import {
    ErrorState,
    PageEmptyState,
    PosterCard,
    PosterCardListSkeleton,
} from "@/components";
import { SEARCH_REFERRER } from "@/constants/navigation";
import { displayYear } from "@/helpers/dateHelper";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { Show } from "../models";
import { ShowLink } from "./showLink";

interface ShowSearchResultsProps {
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onDeleteSearchItem: (index: number) => void;
    onRetry: () => void;
    onToggleWatchlist: (show: Pick<Show, "id">) => void;
    query: string;
    recentSearches: Show[];
    results: Show[] | undefined;
    watchlistIds: ReadonlySet<number>;
}

export const ShowSearchResults: FC<ShowSearchResultsProps> = ({
    error,
    isError,
    isLoading,
    onDeleteSearchItem,
    onRetry,
    onToggleWatchlist,
    query,
    recentSearches,
    results,
    watchlistIds,
}) => {
    const styles = useStyles(createStyles);
    const trimmedQuery = query.trim();
    const showRecent = trimmedQuery.length <= 2;

    return (
        <FlatList
            data={showRecent ? recentSearches : results}
            ListHeaderComponent={
                showRecent && recentSearches.length > 0 ? (
                    <Text variant="heading" style={styles.recentHeading}>
                        Recent Searches
                    </Text>
                ) : undefined
            }
            ListEmptyComponent={
                showRecent ? undefined : isError ? (
                    <ErrorState
                        variant="inline"
                        message={getErrorSummary(error)}
                        onRetry={onRetry}
                    />
                ) : isLoading || results === undefined ? (
                    <PosterCardListSkeleton />
                ) : results.length === 0 ? (
                    <PageEmptyState
                        heading={`No shows found matching "${trimmedQuery}"`}
                        iconSet={Octicons}
                        iconName="search"
                    />
                ) : undefined
            }
            keyboardDismissMode="on-drag"
            renderItem={({ item, index }) => (
                <ShowLink
                    showId={item.id}
                    title={item.name}
                    isOnWatchlist={watchlistIds.has(item.id)}
                    onToggleWatchlist={() => onToggleWatchlist(item)}
                    referrer={SEARCH_REFERRER}
                >
                    <PosterCard
                        heading={item.name}
                        imageUri={item.posterPath}
                        subHeading={displayYear(item.firstAirDate)}
                        actions={
                            showRecent
                                ? [
                                      <SwipeAction
                                          label="Remove"
                                          key="delete"
                                          iconSet={Octicons}
                                          iconName="x"
                                          onPress={() =>
                                              onDeleteSearchItem(index)
                                          }
                                          variant="destructive"
                                      />,
                                  ]
                                : undefined
                        }
                    />
                </ShowLink>
            )}
            keyExtractor={(item) => item.id.toString()}
            contentInsetAdjustmentBehavior="always"
            keyboardShouldPersistTaps="handled"
        />
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    recentHeading: {
        paddingHorizontal: appTheme.page.horizontal,
        marginTop: palette.spacing.small,
        marginBottom: palette.spacing.small,
    },
}));
