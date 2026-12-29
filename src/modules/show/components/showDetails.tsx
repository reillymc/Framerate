import type { FC, ReactNode } from "react";
import { FlatList, View } from "react-native";
import { Link } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";

import {
    Poster,
    PosterRowSkeleton,
    PosterSkeleton,
    TextSkeleton,
} from "@/components";
import { displayFull } from "@/helpers/dateHelper";
import { usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import type { Show } from "../models";

interface ShowDetailsProps {
    children?: ReactNode;
    isLoading: boolean;
    show: Show | undefined;
}

export const ShowDetails: FC<ShowDetailsProps> = ({
    children,
    isLoading,
    show,
}) => {
    const heroPoster = usePosterDimensions({ size: "small" });
    const seasonPoster = usePosterDimensions({
        size: "large",
        teaseSpacing: true,
    });
    const styles = useStyles(createStyles, {
        posterWidth: heroPoster.interval,
        posterHeight: heroPoster.height,
    });

    const firstAirDate = displayFull(show?.firstAirDate);
    const showWithSeasons = show?.seasons?.length ? show : undefined;

    return (
        <>
            {isLoading && !show?.posterPath ? (
                <PosterSkeleton
                    style={styles.floatingPoster}
                    size="small"
                    removeMargin
                />
            ) : (
                <Link.AppleZoomTarget>
                    <Poster
                        style={styles.floatingPoster}
                        size="small"
                        removeMargin
                        imageUri={show?.posterPath}
                    />
                </Link.AppleZoomTarget>
            )}
            <View style={styles.floatingTagline}>
                {isLoading && !show?.tagline ? (
                    <View style={styles.taglineSkeleton}>
                        <TextSkeleton variant="heading" width="90%" />
                        <TextSkeleton variant="heading" width="65%" />
                    </View>
                ) : (
                    <Text variant="heading" numberOfLines={3}>
                        {show?.tagline}
                    </Text>
                )}
            </View>
            <View style={styles.pageContent}>
                {isLoading && !show?.overview ? (
                    <View style={[styles.descriptionSkeleton, styles.element]}>
                        <TextSkeleton variant="body" width="100%" />
                        <TextSkeleton variant="body" width="96%" />
                        <TextSkeleton variant="body" width="88%" />
                        <TextSkeleton variant="body" width="60%" />
                    </View>
                ) : (
                    <Text variant="body" style={styles.element}>
                        {show?.overview}
                    </Text>
                )}
                {showWithSeasons ? (
                    <FlatList
                        horizontal
                        data={showWithSeasons.seasons}
                        style={[styles.posterList, styles.seasonsList]}
                        ListFooterComponent={
                            <View style={styles.seasonListFooter} />
                        }
                        keyExtractor={({ seasonNumber }) =>
                            seasonNumber.toString()
                        }
                        showsHorizontalScrollIndicator={false}
                        snapToAlignment="start"
                        decelerationRate="fast"
                        snapToInterval={seasonPoster.interval}
                        renderItem={({ item }) => (
                            <Link
                                href={{
                                    pathname:
                                        "/shows/[showId]/seasons/[seasonNumber]",
                                    params: {
                                        showId: showWithSeasons.id,
                                        seasonNumber: item.seasonNumber,
                                    },
                                }}
                                asChild
                            >
                                <Link.Trigger>
                                    <Poster
                                        {...seasonPoster.configuration}
                                        imageUri={
                                            item.posterPath ??
                                            showWithSeasons.posterPath
                                        }
                                        heading={
                                            item.name ??
                                            `Season ${item.seasonNumber}`
                                        }
                                        asLink
                                    />
                                </Link.Trigger>
                                <Link.Preview />
                            </Link>
                        )}
                    />
                ) : isLoading ? (
                    <PosterRowSkeleton
                        size="large"
                        teaseSpacing
                        style={styles.seasonsSkeleton}
                    />
                ) : null}
                {firstAirDate ? (
                    <Text style={[styles.section, styles.element]}>
                        {`First Aired: ${firstAirDate}`}
                    </Text>
                ) : (
                    isLoading && (
                        <View style={[styles.section, styles.element]}>
                            <TextSkeleton variant="body" width="40%" />
                        </View>
                    )
                )}
                {children}
            </View>
        </>
    );
};

const createStyles = defineStyles(
    (
        { palette, appTheme, systems },
        {
            posterWidth,
            posterHeight,
        }: {
            posterWidth: number;
            posterHeight: number;
        },
    ) => ({
        floatingPoster: {
            position: "absolute",
            top: -(posterHeight / (7 / 4)),
            left: appTheme.page.horizontal + palette.spacing.small,
            backgroundColor: palette.color.surface,
            shadowColor: systems.shadow.color,
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.5,
            shadowRadius: 5,
        },
        floatingTagline: {
            left:
                appTheme.page.horizontal + posterWidth + palette.spacing.medium,
            top: -palette.spacing.small,
            width: "55%",
            height: 70,
            justifyContent: "center",
        },
        taglineSkeleton: {
            gap: palette.spacing.small,
        },
        pageContent: {
            marginTop: palette.spacing.medium,
        },
        descriptionSkeleton: {
            gap: palette.spacing.small,
        },
        posterList: {
            overflow: "visible",
        },
        seasonsList: {
            paddingTop: palette.spacing.large,
            paddingHorizontal: appTheme.page.horizontal,
        },
        seasonsSkeleton: {
            paddingTop: palette.spacing.large,
        },
        seasonListFooter: {
            width: 16,
        },
        element: {
            paddingHorizontal: appTheme.page.horizontal,
        },
        section: {
            marginTop: palette.spacing.large,
        },
    }),
);
