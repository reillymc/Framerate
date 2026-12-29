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

import type { Movie } from "../models";
import { MovieLink } from "./movieLink";

interface MovieSearchResultsProps {
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onDeleteSearchItem: (index: number) => void;
    onRetry: () => void;
    onToggleWatchlist: (movie: Pick<Movie, "id">) => void;
    query: string;
    recentSearches: Movie[];
    results: Movie[] | undefined;
    watchlistIds: ReadonlySet<number>;
}

export const MovieSearchResults: FC<MovieSearchResultsProps> = ({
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
                        heading={`No movies found matching "${trimmedQuery}"`}
                        iconSet={Octicons}
                        iconName="search"
                    />
                ) : undefined
            }
            keyboardDismissMode="on-drag"
            renderItem={({ item, index }) => (
                <MovieLink
                    movieId={item.id}
                    title={item.title}
                    isOnWatchlist={watchlistIds.has(item.id)}
                    onToggleWatchlist={() => onToggleWatchlist(item)}
                    referrer={SEARCH_REFERRER}
                >
                    <PosterCard
                        heading={item.title}
                        imageUri={item.posterPath}
                        subHeading={displayYear(item.releaseDate)}
                        actions={
                            showRecent
                                ? [
                                      <SwipeAction
                                          label="Remove"
                                          iconSet={Octicons}
                                          key="delete"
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
                </MovieLink>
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
