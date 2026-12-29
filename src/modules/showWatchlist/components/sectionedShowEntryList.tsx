import { type FC, useState } from "react";
import {
    Platform,
    SectionList,
    type SectionListData,
    View,
} from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Undefined } from "@reillymc/es-utils";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { Text } from "@reillymc/react-native-components/typography";
import { addMonths, isBefore } from "date-fns";

import { PosterCard } from "@/components";
import { displayFull, displayWithWeek } from "@/helpers/dateHelper";
import { getSectionScrollPosition } from "@/helpers/getItemLayout";
import { usePosterSectionListLayout } from "@/hooks";
import { ActiveStatuses, type ShowStatus } from "@/modules/show";
import { defineStyles, useStyles } from "@/theme";

import { ShowEntryConstants } from "../../showWatchlist/constants";
import { SortEntriesByLastAirDate, SortEntriesByNextAirDate } from "../helpers";
import type { ShowWatchlistEntry } from "../models";
import { ShowWatchlistLink } from "./showWatchlistLink";

interface SectionedShowEntryListProps {
    entries: ShowWatchlistEntry[];
    isRefreshing: boolean;
    onRefresh: () => void;
    onDeleteEntry: (showId: number) => void;
}

type ShowEntrySection = SectionListData<
    ShowWatchlistEntry,
    {
        data: ShowWatchlistEntry[];
        title?: string;
    }
>;

export const SectionedShowEntryList: FC<SectionedShowEntryListProps> = ({
    entries,
    onDeleteEntry,
    isRefreshing,
    onRefresh,
}) => {
    const { getItemHeight, heights, text } =
        usePosterSectionListLayout<ShowWatchlistEntry>();
    const styles = useStyles(createStyles, {
        listHeaderHeight: heights.listHeaderHeight,
        listHeaderLineHeight: text.listHeaderLineHeight,
        sectionHeaderHeight: heights.sectionHeaderHeight,
        sectionHeadingLineHeight: text.sectionHeadingLineHeight,
    });

    const renderEntry = (item: ShowWatchlistEntry, subHeading?: string) => (
        <ShowWatchlistLink
            showId={item.showId}
            title={item.name}
            isOnWatchlist
            onToggleWatchlist={() => onDeleteEntry(item.showId)}
        >
            <PosterCard
                heading={item.name}
                imageUri={item.posterPath}
                subHeading={subHeading}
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
                                      onDeleteEntry(item.showId);
                                  }}
                                  variant="destructive"
                              />,
                          ]
                }
            />
        </ShowWatchlistLink>
    );

    const currentlyAiringCutOff = addMonths(
        new Date(),
        ShowEntryConstants.currentMonthsAhead,
    );

    const endedShows = entries
        .filter(
            ({ status, nextAirDate }) =>
                (status === undefined ||
                    !ActiveStatuses.includes(status as ShowStatus)) &&
                nextAirDate === undefined,
        )
        .sort(SortEntriesByLastAirDate);

    const nonEndedShows = entries.filter((show) => !endedShows.includes(show));

    const currentShows = nonEndedShows
        .filter(
            ({ nextAirDate }) =>
                nextAirDate !== undefined &&
                isBefore(nextAirDate, currentlyAiringCutOff),
        )
        .sort(SortEntriesByNextAirDate);

    const upcomingShows = nonEndedShows
        .filter(
            ({ nextAirDate }) =>
                nextAirDate === undefined ||
                !isBefore(nextAirDate, currentlyAiringCutOff),
        )
        .sort(SortEntriesByNextAirDate);

    const sectionData: Array<ShowEntrySection> = [
        upcomingShows.length
            ? ({
                  data: upcomingShows,
                  title: "Upcoming",
                  renderItem: ({ item }) =>
                      renderEntry(item, displayFull(item.nextAirDate)),
              } satisfies ShowEntrySection)
            : undefined,
        currentShows.length
            ? ({
                  data: currentShows,
                  title: "Current",
                  renderItem: ({ item }) =>
                      renderEntry(item, displayWithWeek(item.nextAirDate)),
              } satisfies ShowEntrySection)
            : undefined,
        endedShows.length
            ? ({
                  data: endedShows,
                  title: "Concluded",
                  renderItem: ({ item }) => renderEntry(item, item.status),
              } satisfies ShowEntrySection)
            : undefined,
    ].filter(Undefined);

    const [initialScrollPosition] = useState(() => {
        if (!sectionData.length) {
            return getSectionScrollPosition(sectionData, 0, getItemHeight);
        }

        const currentSectionIndex = sectionData.findIndex(
            ({ title }) => title === "Current",
        );
        const sectionIndex =
            currentSectionIndex === -1 ? 0 : currentSectionIndex;

        return getSectionScrollPosition(
            sectionData,
            sectionIndex,
            getItemHeight,
        );
    });

    return (
        <SectionList
            sections={sectionData}
            initialScrollIndex={initialScrollPosition.initialScrollIndex}
            contentOffset={
                Platform.OS === "web"
                    ? undefined
                    : initialScrollPosition.contentOffset
            }
            stickySectionHeadersEnabled
            keyExtractor={(item) => item.showId.toString()}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.contentContainer}
            getItemLayout={getItemHeight}
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            renderSectionHeader={({ section }) => (
                <View style={styles.sectionHeaderContainer}>
                    <Text variant="title" style={styles.sectionHeading}>
                        {section.title}
                    </Text>
                </View>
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
            borderBottomWidth: palette.border.width.thin,
            borderBottomColor: palette.color.border,
            backgroundColor: palette.color.background,
        },
        sectionHeading: {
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
