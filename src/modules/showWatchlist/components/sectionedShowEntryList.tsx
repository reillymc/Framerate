import { type FC, type ReactElement, type ReactNode, useRef } from "react";
import { SectionList, type SectionListData, View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Undefined } from "@reillymc/es-utils";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";
import { addMonths, isBefore } from "date-fns";

import { Poster } from "@/components";
import { displayFull, displayWithWeek } from "@/helpers/dateHelper";
import { getItemLayout } from "@/helpers/getItemLayout";
import { usePosterDimensions } from "@/hooks";
import { ActiveStatuses, type ShowStatus } from "@/modules/show";
import { defineStyles, useStyles } from "@/theme";

import { ShowEntryConstants } from "../../showWatchlist/constants";
import { SortEntriesByLastAirDate, SortEntriesByNextAirDate } from "../helpers";
import type { ShowWatchlistEntry } from "../models";

const LIST_HEADER_HEIGHT = 48;
const SECTION_HEADER_HEIGHT = 44;
const SECTION_FOOTER_HEIGHT = 32;

interface SectionedShowEntryListProps {
    entries: ShowWatchlistEntry[];
    renderItem: (params: {
        item: ShowWatchlistEntry;
        children: ReactNode;
    }) => ReactElement;

    onRefresh: () => void;
    onDeleteEntry: (showId: number) => void;
}

type ShowEntrySection = SectionListData<ShowWatchlistEntry, { title?: string }>;

export const SectionedShowEntryList: FC<SectionedShowEntryListProps> = ({
    entries,
    renderItem,
    onDeleteEntry,
    onRefresh,
}) => {
    const listRef = useRef<SectionList<ShowWatchlistEntry> | null>(null);
    const pendingScrollRef = useRef(true);
    const palette = usePalette();
    const { height } = usePosterDimensions({ size: "tiny" });

    const styles = useStyles(createStyles);

    const itemHeight = height + palette.spacing.medium;

    const getItemHeight = getItemLayout<ShowWatchlistEntry>({
        getItemHeight: itemHeight,
        getSectionHeaderHeight: SECTION_HEADER_HEIGHT,
        getSectionFooterHeight: SECTION_FOOTER_HEIGHT,
        getListHeaderHeight: LIST_HEADER_HEIGHT,
    });

    const renderEntry = (item: ShowWatchlistEntry, subHeading: ReactNode) => (
        <ListItem
            heading={item.name}
            content={<Text variant="caption">{subHeading}</Text>}
            avatar={
                <Poster
                    imageUri={item.posterPath}
                    size="tiny"
                    asLink
                    removeMargin
                />
            }
            corners="square"
            actions={[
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
            ]}
            style={{ height: itemHeight }}
            theme={{
                surface: {
                    backgroundColor: palette.color.background,
                },
            }}
        />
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
                      renderItem({
                          item,
                          children: renderEntry(
                              item,
                              displayFull(item.nextAirDate),
                          ),
                      }),
              } satisfies ShowEntrySection)
            : undefined,
        currentShows.length
            ? ({
                  data: currentShows,
                  title: "Current",
                  renderItem: ({ item }) =>
                      renderItem({
                          item,
                          children: renderEntry(
                              item,
                              displayWithWeek(item.nextAirDate),
                          ),
                      }),
              } satisfies ShowEntrySection)
            : undefined,
        endedShows.length
            ? ({
                  data: endedShows,
                  title: "Concluded",
                  renderItem: ({ item }) =>
                      renderItem({
                          item,
                          children: renderEntry(item, item.status),
                      }),
              } satisfies ShowEntrySection)
            : undefined,
    ].filter(Undefined);

    const scrollToCurrentSection = () => {
        if (!pendingScrollRef.current) return;
        if (!(listRef.current && sectionData.length)) return;

        pendingScrollRef.current = false;

        const currentSectionIndex = sectionData.findIndex(
            ({ title }) => title === "Current",
        );
        const sectionIndex =
            currentSectionIndex === -1 ? 0 : currentSectionIndex;

        if (sectionIndex >= sectionData.length) return;

        listRef.current.scrollToLocation({
            animated: false,
            sectionIndex,
            itemIndex: 0,
        });
    };

    return (
        <SectionList
            sections={sectionData}
            ref={listRef}
            stickySectionHeadersEnabled
            keyExtractor={(item) => item.showId.toString()}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.container}
            getItemLayout={getItemHeight}
            onLayout={scrollToCurrentSection}
            refreshing={false}
            onRefresh={onRefresh}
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
            renderSectionFooter={() => (
                <View style={{ height: SECTION_FOOTER_HEIGHT }} />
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

const createStyles = defineStyles(({ palette, appTheme, theme }) => ({
    container: {
        paddingBottom: palette.spacing.large,
        backgroundColor: palette.color.background,
    },
    sectionHeaderContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
        height: SECTION_HEADER_HEIGHT,
        paddingHorizontal: appTheme.page.horizontal,
        borderBottomWidth: palette.border.width.thin,
        borderBottomColor: palette.color.border,
        backgroundColor: palette.color.background,
    },
    yearHeading: {
        lineHeight: theme.text.font.display.size,
    },
    monthHeading: {
        lineHeight: theme.text.font.display.size,
    },
    header: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: palette.spacing.large,
    },
}));
