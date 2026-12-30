import type { FC } from "react";
import { ScrollView, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";

import {
    ErrorState,
    HeaderIconAction,
    PageEmptyState,
    ScreenLayout,
} from "@/components";
import {
    getRatingLabel,
    ReviewDisplay,
    ReviewDisplaySkeleton,
} from "@/modules/review";
import { useSeasonReview } from "@/modules/seasonReview";
import { useCurrentUserConfig } from "@/modules/user";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const Review: FC = () => {
    const { reviewId } = useLocalSearchParams<{ reviewId: string }>();

    const router = useRouter();
    const styles = useStyles(createStyles);

    const { configuration } = useCurrentUserConfig();
    const {
        data: review,
        error,
        isError,
        isPending,
        refetch,
    } = useSeasonReview(reviewId);

    return (
        <ScreenLayout
            options={{
                title: getRatingLabel(
                    review?.rating,
                    configuration.ratings.starCount,
                    review ? "Watched" : "",
                ),
                headerRight: () => (
                    <HeaderIconAction
                        accessibilityLabel="Edit watch"
                        iconSet={Octicons}
                        iconName="pencil"
                        disabled={!review}
                        onPress={() =>
                            router.push({
                                pathname:
                                    "/shows/seasons/watches/[reviewId]/edit",
                                params: { reviewId },
                            })
                        }
                    />
                ),
            }}
            isLoading={isPending}
            loading={
                <View style={styles.container}>
                    <ReviewDisplaySkeleton />
                </View>
            }
            isErrored={isError}
            errored={
                <ErrorState
                    message={getErrorSummary(error)}
                    onRetry={() => void refetch()}
                />
            }
            isEmpty={!review}
            empty={<PageEmptyState heading="Watch not found" />}
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.container}
            >
                {review && (
                    <ReviewDisplay
                        review={review}
                        starCount={configuration.ratings.starCount}
                    />
                )}
            </ScrollView>
        </ScreenLayout>
    );
};

export default Review;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: palette.spacing.large,
    },
}));
