import { type FC, useState } from "react";
import { Platform, SectionList, View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { Text } from "@reillymc/react-native-components/typography";

import { PosterCard } from "@/components";
import { getSectionScrollPosition } from "@/helpers/getItemLayout";
import { usePosterSectionListLayout } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import { formatItemDate, getGroupedEntries } from "../helpers";
import type { MovieWatchlistEntry } from "../models";
import { MovieWatchlistLink } from "./movieWatchlistLink";

const now = new Date();
interface SectionedMovieEntryListProps {
    entries: MovieWatchlistEntry[];
    jumpToDate?: Date;
    isRefreshing: boolean;
    onRefresh: () => void;
    onDeleteEntry: (movieId: number) => void;
}

export const SectionedMovieEntryList: FC<SectionedMovieEntryListProps> = ({
    entries,
    jumpToDate,
    isRefreshing,
    onRefresh,
    onDeleteEntry,
}) => {
    const { getItemHeight, heights, text } =
        usePosterSectionListLayout<MovieWatchlistEntry>();
    const styles = useStyles(createStyles, {
        listHeaderHeight: heights.listHeaderHeight,
        listHeaderLineHeight: text.listHeaderLineHeight,
        sectionHeaderHeight: heights.sectionHeaderHeight,
        sectionHeadingLineHeight: text.sectionHeadingLineHeight,
    });
    const sectionData = getGroupedEntries(entries);

    const [initialScrollPosition] = useState(() => {
        if (!sectionData.length) {
            return getSectionScrollPosition(sectionData, 0, getItemHeight);
        }

        const sectionCount = sectionData.length - 1;
        const closest =
            sectionCount -
            sectionData
                .toReversed()
                .findIndex((section) => section.date >= (jumpToDate ?? now));
        const sectionIndex = closest > sectionCount ? 0 : closest;

        return getSectionScrollPosition(
            sectionData,
            sectionIndex,
            getItemHeight,
        );
    });

    if (!sectionData.length) return null;

    return (
        <SectionList
            sections={sectionData}
            initialScrollIndex={initialScrollPosition.initialScrollIndex}
            contentOffset={
                Platform.OS === "web"
                    ? undefined
                    : initialScrollPosition.contentOffset
            }
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            getItemLayout={getItemHeight}
            renderSectionHeader={({ section }) => (
                <View style={styles.sectionHeaderContainer}>
                    <Text variant="title" style={styles.monthHeading}>
                        {section.monthTitle}
                    </Text>
                    <Text variant="display" style={styles.yearHeading}>
                        {section.yearTitle}
                    </Text>
                </View>
            )}
            stickySectionHeadersEnabled
            renderItem={({ item, section }) => (
                <MovieWatchlistLink
                    movieId={item.movieId}
                    title={item.title}
                    isOnWatchlist
                    onToggleWatchlist={() => onDeleteEntry(item.movieId)}
                >
                    <PosterCard
                        heading={item.title}
                        imageUri={item.posterPath}
                        subHeading={formatItemDate(
                            item.releaseDate,
                            section.yearTitle === "Older",
                        )}
                        actions={
                            Platform.OS === "web"
                                ? undefined
                                : [
                                      <SwipeAction
                                          label="Remove"
                                          iconSet={Octicons}
                                          key="delete"
                                          iconName="dash"
                                          onPress={() => {
                                              onDeleteEntry(item.movieId);
                                          }}
                                          variant="destructive"
                                      />,
                                  ]
                        }
                    />
                </MovieWatchlistLink>
            )}
            renderSectionFooter={() => (
                <View style={{ height: heights.sectionFooterHeight }} />
            )}
            ListHeaderComponent={
                <Text
                    variant="body"
                    style={styles.header}
                >{`${entries.length} items on watchlist`}</Text>
            }
            keyExtractor={(item) => item.movieId.toString()}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.contentContainer}
        />
    );
};

const createStyles = defineStyles(
    (
        { palette, appTheme },
        {
            listHeaderHeight,
            listHeaderLineHeight,
            sectionHeaderHeight,
            sectionHeadingLineHeight,
        }: {
            listHeaderHeight: number;
            listHeaderLineHeight: number;
            sectionHeaderHeight: number;
            sectionHeadingLineHeight: number;
        },
    ) => ({
        contentContainer: {
            paddingBottom: palette.spacing.large,
            backgroundColor: palette.color.background,
        },
        sectionHeaderContainer: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
            height: sectionHeaderHeight,
            paddingHorizontal: appTheme.page.horizontal,
            borderBottomWidth: 1,
            borderBottomColor: palette.color.border,
            backgroundColor: palette.color.background,
        },
        yearHeading: {
            lineHeight: sectionHeadingLineHeight,
        },
        monthHeading: {
            lineHeight: sectionHeadingLineHeight,
        },
        header: {
            height: listHeaderHeight,
            lineHeight: listHeaderLineHeight,
            paddingHorizontal: appTheme.page.horizontal,
            paddingTop: palette.spacing.large,
        },
    }),
);
