import { type FC, type ReactElement, type ReactNode, useRef } from "react";
import { SectionList, View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { Poster } from "@/components";
import { getItemLayout } from "@/helpers/getItemLayout";
import { usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import { formatItemDate, getGroupedEntries } from "../helpers";
import type { MovieWatchlistEntry } from "../models";

const LIST_HEADER_HEIGHT = 48;
const SECTION_HEADER_HEIGHT = 44;
const SECTION_FOOTER_HEIGHT = 32;

const now = new Date();
interface SectionedMovieEntryListProps {
    entries: MovieWatchlistEntry[];
    jumpToDate?: Date;
    renderItem: (params: {
        item: MovieWatchlistEntry;
        children: ReactNode;
    }) => ReactElement;
    onRefresh: () => void;
    onDeleteEntry: (movieId: number) => void;
}

export const SectionedMovieEntryList: FC<SectionedMovieEntryListProps> = ({
    entries,
    jumpToDate,
    renderItem,
    onRefresh,
    onDeleteEntry,
}) => {
    const listRef = useRef<SectionList<MovieWatchlistEntry> | null>(null);
    const pendingScrollRef = useRef(true);
    const palette = usePalette();
    const { height } = usePosterDimensions({ size: "tiny" });
    const itemHeight = height + palette.spacing.medium;

    const styles = useStyles(createStyles);

    const sectionData = getGroupedEntries(entries);

    const getItemHeight = getItemLayout<MovieWatchlistEntry>({
        getItemHeight: itemHeight,
        getSectionHeaderHeight: SECTION_HEADER_HEIGHT,
        getSectionFooterHeight: SECTION_FOOTER_HEIGHT,
        getListHeaderHeight: LIST_HEADER_HEIGHT,
    });

    const scrollToCurrentSection = () => {
        if (!pendingScrollRef.current) return;
        if (!(listRef.current && sectionData.length)) return;

        pendingScrollRef.current = false;

        const sectionCount = sectionData.length - 1;

        const closest =
            sectionCount -
            sectionData
                .toReversed()
                .findIndex((section) => section.date >= (jumpToDate ?? now));

        listRef.current.scrollToLocation({
            animated: false,
            sectionIndex: closest > sectionCount ? 0 : closest,
            itemIndex: 0,
        });
    };
    if (!sectionData.length) return null;

    return (
        <SectionList
            sections={sectionData}
            ref={listRef}
            refreshing={false}
            onRefresh={onRefresh}
            onScrollToIndexFailed={(info) => {
                const wait = new Promise((resolve) => setTimeout(resolve, 100));
                wait.then(() => {
                    listRef.current?.scrollToLocation({
                        sectionIndex: info.index,
                        itemIndex: 0,
                        animated: false,
                    });
                });
            }}
            onLayout={scrollToCurrentSection}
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
            renderItem={({ item, section }) =>
                renderItem({
                    item,
                    children: (
                        <ListItem
                            heading={item.title}
                            content={
                                <Text variant="caption">
                                    {formatItemDate(
                                        item.releaseDate,
                                        section.yearTitle === "Older",
                                    )}
                                </Text>
                            }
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
                                        onDeleteEntry(item.movieId);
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
                    ),
                })
            }
            renderSectionFooter={() => (
                <View style={{ height: SECTION_FOOTER_HEIGHT }} />
            )}
            ListHeaderComponent={
                <Text
                    variant="body"
                    style={styles.header}
                >{`${entries.length} items on watchlist`}</Text>
            }
            keyExtractor={(item) => item.movieId.toString()}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.container}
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
        borderBottomWidth: 1,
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
