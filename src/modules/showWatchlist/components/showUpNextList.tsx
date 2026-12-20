import { type FC, useRef } from "react";
import {
    ScrollView,
    type ScrollViewInstance,
    StyleSheet,
    View,
    type ViewInstance,
} from "react-native";
import { Link } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";
import { addDays, isBefore, isSameDay, subDays } from "date-fns";

import { Poster } from "@/components/poster";
import { ActiveStatuses, type ShowStatus } from "@/modules/show";
import { type AppStylesContext, useAppTheme, useStyles } from "@/theme";

import type { ShowWatchlist, ShowWatchlistEntry } from "../models";

interface ShowUpNextListProps {
    watchlist: ShowWatchlist | undefined;
    onAddWatch: (entry: ShowWatchlistEntry) => void;
    onRemoveWatchlist: (entry: ShowWatchlistEntry) => void;
}

export const ShowUpNextList: FC<ShowUpNextListProps> = ({
    onAddWatch,
    onRemoveWatchlist,
    watchlist,
}) => {
    const styles = useStyles(createStyles);
    const theme = useAppTheme();
    const listRef = useRef<ScrollViewInstance>(null);
    const todayRef = useRef<ViewInstance>(null);

    const currentlyAiringCutOff = addDays(new Date(), 7);

    const entries =
        watchlist?.entries?.filter(
            ({ status, nextAirDate }) =>
                (status === undefined ||
                    ActiveStatuses.includes(status as ShowStatus)) &&
                nextAirDate !== undefined &&
                isBefore(nextAirDate, currentlyAiringCutOff),
        ) ?? [];

    const now = new Date();

    const prevDays = Array.from({ length: 6 }).map((_, i) => subDays(now, i));
    const nextDays = Array.from({ length: 6 }).map((_, i) =>
        addDays(now, i + 1),
    );

    const days = [...prevDays.reverse(), ...nextDays].map((day) => ({
        day,
        entries: entries.filter(
            (entry) => entry.nextAirDate && isSameDay(entry.nextAirDate, day),
        ),
    }));

    return (
        <ScrollView
            style={styles.calendarList}
            contentContainerStyle={styles.calendarContainer}
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            ref={listRef}
            onLayout={() => {
                todayRef.current?.measure((_x, _y, _w, _h, pageX) => {
                    const x = pageX - theme.spacing.medium;
                    listRef.current?.scrollTo({ x, animated: false });
                });
            }}
        >
            <View style={styles.trailContainer}>
                <View style={styles.trail} />
                <View style={styles.trailMedium} />
            </View>
            {days.map((item, index) => (
                <View
                    key={item.day.toDateString()}
                    style={styles.dayContainer}
                    ref={index === 5 ? todayRef : undefined}
                >
                    <View
                        style={[
                            styles.dayMarker,
                            index === 5 && styles.markerToday,
                        ]}
                    >
                        {!!item.entries.length && (
                            <View style={styles.posterContainer}>
                                {item.entries.map((entry) => (
                                    <Link
                                        key={entry.showId}
                                        href={{
                                            pathname: "/shows/show",
                                            params: {
                                                id: entry.showId,
                                                name: entry.name,
                                                posterPath: entry.posterPath,
                                            },
                                        }}
                                        asChild
                                    >
                                        <Link.Menu title={entry.name}>
                                            <Link.MenuAction
                                                title="Add Watch"
                                                onPress={() =>
                                                    onAddWatch(entry)
                                                }
                                                icon="plus"
                                            />
                                            <Link.MenuAction
                                                title={"Remove from Watchlist"}
                                                onPress={() =>
                                                    onRemoveWatchlist(entry)
                                                }
                                                icon={"eye.slash"}
                                            />
                                        </Link.Menu>
                                        <Link.Trigger>
                                            <Poster
                                                size="tiny"
                                                imageUri={entry.posterPath}
                                                removeMargin
                                                asLink
                                            />
                                        </Link.Trigger>
                                        <Link.Preview />
                                    </Link>
                                ))}
                            </View>
                        )}
                        <Text variant="body" style={{ fontWeight: 600 }}>
                            {index === 5
                                ? "Today"
                                : item.day.toLocaleString("default", {
                                      weekday:
                                          item.entries.length > 1
                                              ? "long"
                                              : "short",
                                  })}
                        </Text>
                    </View>
                </View>
            ))}
            <View style={styles.trailContainer}>
                <View style={styles.trailMedium} />
                <View style={styles.trail} />
            </View>
        </ScrollView>
    );
};

const createStyles = ({
    appTheme: { spacing, color, border },
}: AppStylesContext) =>
    StyleSheet.create({
        calendarList: {
            overflow: "visible",
        },
        calendarContainer: {
            paddingLeft: spacing.pageHorizontal,
            paddingBlock: spacing.medium,
            alignItems: "center",
            minHeight: 160,
        },
        dayContainer: {
            marginHorizontal: spacing.small,
        },
        dayMarker: {
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: color.foreground,
            borderColor: color.primary,
            borderWidth: border.width.regular,
            padding: spacing.small,
            minHeight: 48,
            width: "100%",
            minWidth: 48,
            borderRadius: 24,
        },
        markerToday: {
            backgroundColor: color.primary,
            borderColor: color.foreground,
        },
        posterContainer: {
            flexDirection: "row",
            gap: spacing.tiny,
            marginHorizontal: spacing.tiny,
            marginVertical: spacing.tiny,
        },
        trail: {
            backgroundColor: color.foreground,
            width: 8,
            height: 8,
            borderRadius: border.radius.tight,
            borderColor: color.primary,
            borderWidth: border.width.regular,
            marginHorizontal: spacing.medium,
        },
        trailContainer: {
            marginHorizontal: spacing.small,
            flexDirection: "row",
            alignItems: "center",
        },
        trailMedium: {
            backgroundColor: color.foreground,
            width: 16,
            height: 16,
            borderRadius: border.radius.loose,
            borderColor: color.primary,
            borderWidth: border.width.regular,
        },
    });
