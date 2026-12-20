import { type FC, useMemo } from "react";
import { FlatList, useWindowDimensions, View } from "react-native";
import { Redirect, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Undefined } from "@reillymc/es-utils";
import { Text } from "@reillymc/react-native-components/typography";

import {
    MediaHeaderButtons,
    MediaLinks,
    ScreenLayout,
    TmdbImage,
} from "@/components";
import { MediaType } from "@/constants/mediaTypes";
import { usePageWidth } from "@/hooks";
import { useClientConfig } from "@/modules/meta";
import { RatingHistoryChart, ReviewTimelineItem } from "@/modules/review";
import { useSeason } from "@/modules/season";
import { useSeasonReviews } from "@/modules/seasonReview";
import { useShow } from "@/modules/show";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const Season: FC = () => {
    const { showId: showIdParam, seasonNumber: seasonNumberParam } =
        useLocalSearchParams<{
            showId: string;
            seasonNumber: string;
        }>();

    const router = useRouter();

    const parsedShowId = showIdParam
        ? Number.parseInt(showIdParam, 10)
        : Number.NaN;
    const showId =
        Number.isSafeInteger(parsedShowId) && parsedShowId > 0
            ? parsedShowId
            : undefined;
    const parsedSeasonNumber = seasonNumberParam
        ? Number.parseInt(seasonNumberParam, 10)
        : Number.NaN;
    const seasonNumber =
        Number.isSafeInteger(parsedSeasonNumber) && parsedSeasonNumber > 0
            ? parsedSeasonNumber
            : undefined;
    const { fontScale } = useWindowDimensions();
    const width = usePageWidth();

    const { configuration } = useCurrentUserConfig();
    const { data: clientConfig } = useClientConfig();
    const { data: show } = useShow(showId);
    const { data: season } = useSeason(showId, seasonNumber);
    const { data: reviews } = useSeasonReviews({ showId, seasonNumber });

    const reviewList = useMemo(
        () => reviews?.pages.flat().filter(Undefined) ?? [],
        [reviews],
    );

    const airDate = season?.airDate
        ? new Date(season.airDate).toLocaleString("default", {
              year: "numeric",
              month: "long",
              day: "numeric",
          })
        : undefined;

    const styles = useStyles(createStyles, { fontScale, width });

    if (!(showId && seasonNumber)) {
        return (
            <Redirect
                href={
                    showId
                        ? {
                              pathname: "/shows/[showId]",
                              params: { showId },
                          }
                        : "/shows"
                }
            />
        );
    }

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: season?.name ?? show?.name,
                        headerRight: () => (
                            <MediaHeaderButtons
                                onAddReview={() => {
                                    if (!(showId && seasonNumber)) return;
                                    router.push({
                                        pathname:
                                            "/shows/[showId]/seasons/[seasonNumber]/watches/new",
                                        params: {
                                            showId,
                                            seasonNumber,
                                        },
                                    });
                                }}
                            />
                        ),
                    }}
                />
            }
        >
            <FlatList
                contentInsetAdjustmentBehavior="automatic"
                contentContainerStyle={styles.container}
                data={season?.episodes}
                style={styles.page}
                initialNumToRender={season?.episodes?.length} // Issue in FlatList: https://github.com/facebook/react-native/issues/36766#issuecomment-1853107471
                keyExtractor={({ episodeNumber }) => episodeNumber.toString()}
                ListHeaderComponent={
                    <>
                        <Text variant="body">{season?.overview}</Text>
                        {airDate && (
                            <Text variant="body" style={styles.topMargin}>
                                {`First Aired: ${airDate}`}
                            </Text>
                        )}
                        <MediaLinks
                            mediaExternalLinks={
                                clientConfig?.mediaExternalLinks
                            }
                            mediaType={MediaType.Season}
                            imdbId={show?.externalIds?.imdbId}
                            tmdbId={show?.id}
                            seasonNumber={seasonNumber}
                        />
                        {!!reviewList?.length && (
                            <>
                                <Text variant="title" style={styles.topMargin}>
                                    Watch History
                                </Text>
                                <RatingHistoryChart
                                    reviews={reviewList}
                                    starCount={configuration.ratings.starCount}
                                />
                                <FlatList
                                    contentInsetAdjustmentBehavior="automatic"
                                    scrollEnabled={false}
                                    data={reviewList}
                                    renderItem={({ item, index }) => (
                                        <ReviewTimelineItem
                                            key={item.reviewId}
                                            starCount={
                                                configuration.ratings.starCount
                                            }
                                            review={item}
                                            hideTimeline={
                                                index === reviewList.length - 1
                                            }
                                            onPress={() =>
                                                router.push({
                                                    pathname:
                                                        "/shows/seasons/watches/[reviewId]",
                                                    params: {
                                                        reviewId: item.reviewId,
                                                    },
                                                })
                                            }
                                        />
                                    )}
                                    style={styles.list}
                                />
                            </>
                        )}
                        <Text variant="title" style={styles.topMargin}>
                            Episodes
                        </Text>
                    </>
                }
                renderItem={({ item }) => {
                    const airDate = item?.airDate
                        ? new Date(item.airDate).toLocaleString("default", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                          })
                        : undefined;

                    return (
                        <View style={styles.episode}>
                            <View style={styles.episodeInnerContainer}>
                                <TmdbImage
                                    path={item.stillPath ?? show?.backdropPath}
                                    type="backdrop"
                                    style={styles.episodeImage}
                                />
                                <View style={styles.episodeDetails}>
                                    <View>
                                        {!!item.name && (
                                            <Text variant="caption">
                                                {`Episode ${item.episodeNumber}`}
                                            </Text>
                                        )}
                                        <Text
                                            variant="heading"
                                            numberOfLines={2}
                                        >
                                            {item.name ??
                                                `Episode ${item.episodeNumber}`}
                                        </Text>
                                    </View>
                                    {airDate && (
                                        <Text variant="body">{airDate}</Text>
                                    )}
                                </View>
                            </View>
                            {!!item.overview && (
                                <Text variant="caption">{item.overview}</Text>
                            )}
                            <MediaLinks
                                mediaExternalLinks={
                                    clientConfig?.mediaExternalLinks
                                }
                                mediaType={MediaType.Episode}
                                imdbId={show?.externalIds?.imdbId}
                                tmdbId={show?.id}
                                episodeNumber={item.episodeNumber}
                                seasonNumber={seasonNumber}
                            />
                        </View>
                    );
                }}
            />
        </ScreenLayout>
    );
};

export default Season;

const createStyles = defineStyles(
    (
        { palette, appTheme },
        { fontScale, width }: { fontScale: number; width: number },
    ) => {
        const imageAspect = 5 / 7;
        const imageWidth = Math.floor(width * (2 / 5));
        const imageHeight = Math.floor(imageWidth * imageAspect * fontScale);

        return {
            page: {
                backgroundColor: palette.color.background,
            },
            container: {
                paddingBottom: 80,
                paddingHorizontal: appTheme.page.horizontal,
            },
            topMargin: {
                marginTop: palette.spacing.large,
            },
            list: {
                marginTop: palette.spacing.large,
            },
            episode: {
                marginVertical: palette.spacing.medium,
                gap: palette.spacing.small,
            },
            episodeImage: {
                width: imageWidth,
                height: imageHeight,
                borderRadius: palette.border.radius.regular,
            },
            episodeInnerContainer: {
                flexDirection: "row",
            },
            episodeDetails: {
                flex: 1,
                marginLeft: palette.spacing.small,
                justifyContent: "space-between",
            },
        };
    },
);
