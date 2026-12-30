import type { FC } from "react";
import { FlatList } from "react-native";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { Undefined } from "@reillymc/es-utils";
import { EmptyState } from "@reillymc/react-native-components/feedback";
import { Text } from "@reillymc/react-native-components/typography";

import {
    ErrorState,
    MediaHeaderButtons,
    PageEmptyState,
    ScreenLayout,
} from "@/components";
import { useClientConfig } from "@/modules/meta";
import { ReviewHistory } from "@/modules/review";
import {
    SeasonDetails,
    SeasonEpisodeListSkeleton,
    SeasonEpisodeRow,
    useSeason,
} from "@/modules/season";
import { useSeasonReviews } from "@/modules/seasonReview";
import { useShow } from "@/modules/show";
import { useCurrentUserConfig } from "@/modules/user";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const parseIntegerParam = (param: string | undefined, minimum: number) => {
    const parsed = param ? Number.parseInt(param, 10) : Number.NaN;
    return Number.isSafeInteger(parsed) && parsed >= minimum
        ? parsed
        : undefined;
};

const Season: FC = () => {
    const { showId: showIdParam, seasonNumber: seasonNumberParam } =
        useLocalSearchParams<{
            showId: string;
            seasonNumber: string;
        }>();

    const router = useRouter();

    const showId = parseIntegerParam(showIdParam, 1);
    const seasonNumber = parseIntegerParam(seasonNumberParam, 0);

    const { configuration } = useCurrentUserConfig();
    const { data: clientConfig } = useClientConfig();
    const { data: show } = useShow(showId);
    const {
        data: season,
        error: seasonError,
        isError: isSeasonError,
        isFetching: isSeasonFetching,
        isLoading: isSeasonDataLoading,
        isPlaceholderData: isSeasonPlaceholderData,
        refetch: refetchSeason,
    } = useSeason(showId, seasonNumber);
    const isSeasonLoading =
        isSeasonDataLoading || (isSeasonPlaceholderData && isSeasonFetching);
    const {
        data: reviews,
        error: reviewsError,
        isError: isReviewsError,
        isLoading: isReviewsLoading,
        refetch: refetchReviews,
    } = useSeasonReviews({ showId, seasonNumber });

    const reviewList = reviews?.pages.flat().filter(Undefined) ?? [];
    const styles = useStyles(createStyles);

    if (showId === undefined || seasonNumber === undefined) {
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
            options={{
                title: season?.name ?? show?.name,
                headerRight: () => (
                    <MediaHeaderButtons
                        onAddReview={() => {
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
            isErrored={isSeasonError}
            errored={
                <ErrorState
                    message={getErrorSummary(seasonError)}
                    onRetry={() => void refetchSeason()}
                />
            }
            isEmpty={!(season || isSeasonLoading)}
            empty={<PageEmptyState heading="Season not found" />}
        >
            <FlatList
                contentInsetAdjustmentBehavior="automatic"
                contentContainerStyle={styles.container}
                data={season?.episodes}
                style={styles.page}
                keyExtractor={({ episodeNumber }) => episodeNumber.toString()}
                ListHeaderComponent={
                    <>
                        <SeasonDetails
                            clientConfig={clientConfig}
                            isLoading={isSeasonLoading}
                            show={show}
                            season={season}
                            seasonNumber={seasonNumber}
                        />
                        <Text variant="title" style={styles.sectionHeading}>
                            Watch History
                        </Text>
                        <ReviewHistory
                            error={reviewsError}
                            isError={isReviewsError}
                            isLoading={isReviewsLoading}
                            onPressReview={(review) =>
                                router.push({
                                    pathname:
                                        "/shows/seasons/watches/[reviewId]",
                                    params: { reviewId: review.reviewId },
                                })
                            }
                            onRetry={() => void refetchReviews()}
                            reviews={reviewList}
                            starCount={configuration.ratings.starCount}
                        />
                        <Text variant="title" style={styles.sectionHeading}>
                            Episodes
                        </Text>
                    </>
                }
                ListEmptyComponent={
                    isSeasonLoading && !season?.episodes?.length ? (
                        <SeasonEpisodeListSkeleton />
                    ) : !isSeasonLoading && season ? (
                        <EmptyState
                            heading="No episodes available"
                            style={styles.emptyState}
                        />
                    ) : undefined
                }
                renderItem={({ item }) => (
                    <SeasonEpisodeRow
                        clientConfig={clientConfig}
                        episode={item}
                        seasonNumber={seasonNumber}
                        show={show}
                    />
                )}
            />
        </ScreenLayout>
    );
};

export default Season;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    page: {
        backgroundColor: palette.color.background,
    },
    container: {
        paddingBottom: 80,
    },
    sectionHeading: {
        marginTop: palette.spacing.large,
        paddingHorizontal: appTheme.page.horizontal,
    },
    emptyState: {
        alignSelf: "stretch",
        justifyContent: "center",
        padding: palette.spacing.large,
    },
}));
