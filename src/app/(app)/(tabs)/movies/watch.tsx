import type { FC } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";

import { HeaderIconAction, ScreenLayout } from "@/components";
import { useMovieReview } from "@/modules/movieReview";
import { getRatingLabel, ReviewDisplay } from "@/modules/review";
import { useCurrentUserConfig } from "@/modules/user";
import { type AppStylesContext, useStyles } from "@/theme";

const Review: FC = () => {
    const { reviewId } = useLocalSearchParams<{ reviewId: string }>();

    const router = useRouter();
    const styles = useStyles(createStyles);

    const { configuration } = useCurrentUserConfig();
    const { data: review } = useMovieReview(reviewId);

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
                            <HeaderIconAction
                                iconSet={Octicons}
                                iconName="pencil"
                                onPress={() =>
                                    router.push({
                                        pathname: "/movies/editWatch",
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

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        container: {
            paddingHorizontal: spacing.pageHorizontal,
            paddingTop: spacing.pageTop,
            paddingBottom: spacing.large,
        },
    });
