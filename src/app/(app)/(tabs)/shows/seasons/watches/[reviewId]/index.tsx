import type { FC } from "react";
import { ScrollView } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconButton } from "@reillymc/react-native-components/actions";

import { ScreenLayout } from "@/components";
import { getRatingLabel, ReviewDisplay } from "@/modules/review";
import { useSeasonReview } from "@/modules/seasonReview";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const Review: FC = () => {
    const { reviewId } = useLocalSearchParams<{ reviewId: string }>();

    const router = useRouter();
    const styles = useStyles(createStyles);

    const { configuration } = useCurrentUserConfig();
    const { data: review } = useSeasonReview(reviewId);

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: review?.rating
                            ? getRatingLabel(
                                  review.rating,
                                  configuration.ratings.starCount,
                              )
                            : "Watched",
                        headerRight: () => (
                            <IconButton
                                iconSet={Octicons}
                                iconName="pencil"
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
                />
            }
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
