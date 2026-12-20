import {
    type FC,
    type ReactElement,
    type ReactNode,
    useCallback,
    useMemo,
    useRef,
} from "react";
import {
    Platform,
    SectionList,
    type SectionListData,
    StyleSheet,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Undefined } from "@reillymc/es-utils";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";
import { Text } from "@reillymc/react-native-components/typography";
import { addMonths, isBefore } from "date-fns";

import { Poster } from "@/components";
import { displayFull, displayWithWeek } from "@/helpers/dateHelper";
import { getItemLayout } from "@/helpers/getItemLayout";
import { usePosterDimensions } from "@/hooks";
import { ActiveStatuses, type ShowStatus } from "@/modules/show";
import { type AppStylesContext, useAppTheme, useStyles } from "@/theme";

import { ShowEntryConstants } from "../../showWatchlist/constants";
import { SortEntriesByLastAirDate, SortEntriesByNextAirDate } from "../helpers";
import type { ShowWatchlistEntry } from "../models";

const HEADER_HEIGHT = 48;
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
    const { top } = useSafeAreaInsets();
    const theme = useAppTheme();
    const { height } = usePosterDimensions({ size: "tiny" });

    const styles = useStyles(createStyles, { top });

    const itemHeight = useMemo(
        () => height + theme.spacing.medium,
        [height, theme.spacing.medium],
    );

    const getItemHeight = useMemo(() => {
        return getItemLayout<ShowWatchlistEntry>({
            getItemHeight: itemHeight,
            getSectionHeaderHeight: SECTION_HEADER_HEIGHT,
            getSectionFooterHeight: SECTION_FOOTER_HEIGHT,
        });
    }, [itemHeight]);

    const renderEntry = useCallback(
        (item: ShowWatchlistEntry, subHeading: ReactNode) => (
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
                        backgroundColor: theme.color.background,
                    },
                }}
            />
        ),
        [itemHeight, onDeleteEntry, theme],
    );

    const sectionData: Array<ShowEntrySection> = useMemo(() => {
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

        const nonEndedShows = entries.filter(
            (show) => !endedShows.includes(show),
        );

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

        return [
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
    }, [entries, renderEntry, renderItem]);

    const scrollToCurrentSection = useCallback(() => {
        if (!(listRef.current && sectionData.length)) return;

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
    }, [sectionData]);

    return (
        <SectionList
            sections={sectionData}
            ref={listRef}
            stickySectionHeadersEnabled
            keyExtractor={(item) => item.showId.toString()}
            contentInsetAdjustmentBehavior="automatic"
            contentInset={
                Platform.OS === "ios" ? { top: top + HEADER_HEIGHT } : undefined
            }
            contentContainerStyle={styles.container}
            getItemLayout={getItemHeight}
            onLayout={scrollToCurrentSection}
            refreshing={false}
            onRefresh={onRefresh}
            renderSectionHeader={({ section }) => (
                <BlurView
                    intensity={50}
                    tint="default"
                    style={styles.sectionHeaderContainer}
                >
                    <View style={styles.sectionHeaderInnerContainer} />
                    <Text variant="title" style={styles.monthHeading}>
                        {section.monthTitle}
                    </Text>
                    <Text variant="display" style={styles.yearHeading}>
                        {section.yearTitle}
                    </Text>
                </BlurView>
            )}
            renderSectionFooter={() => (
                <View style={{ height: SECTION_FOOTER_HEIGHT }} />
            )}
            ListHeaderComponent={
                <View style={styles.headerContainer}>
                    <Text
                        variant="body"
                        style={styles.header}
                    >{`${entries.length} items on watchlist`}</Text>
                </View>
            }
        />
    );
};

const createStyles = (
    {
        appTheme: {
            spacing,
            color,
            border,
            legacyStyles: { text },
        },
    }: AppStylesContext,
    { top }: { top: number },
) =>
    StyleSheet.create({
        container: {
            paddingBottom: spacing.large,
            backgroundColor: color.background,
        },
        sectionHeaderContainer: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
            height: SECTION_HEADER_HEIGHT,
            paddingHorizontal: spacing.pageHorizontal,
            borderBottomWidth: border.width.thin,
            borderBottomColor: color.border,
            backgroundColor:
                Platform.OS === "android" ? color.foreground : undefined,
        },
        sectionHeaderInnerContainer: {
            ...StyleSheet.absoluteFill,
            backgroundColor: color.background,
            opacity: 0.9,
        },
        yearHeading: {
            lineHeight: text.font.display.size,
        },
        monthHeading: {
            lineHeight: text.font.display.size,
        },
        headerContainer: {
            marginTop: -(top + HEADER_HEIGHT),
            height: top + HEADER_HEIGHT,
        },
        header: {
            paddingHorizontal: spacing.pageHorizontal,
            paddingTop: spacing.large,
        },
    });
