import type { FC } from "react";
import { Pressable, View } from "react-native";
import { Rating } from "@reillymc/react-native-components/display";
import { Text } from "@reillymc/react-native-components/typography";

import { Poster } from "@/components";
import { usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import { ratingToStars } from "../helpers";
import { AbsoluteRatingScale, type Review } from "../models";

interface ReviewSummaryCardProps {
    review: Review;
    starCount: number;
    mediaTitle: string;
    mediaDate?: string;
    mediaPosterPath?: string;
    onPress?: () => void;
}

export const ReviewSummaryCard: FC<ReviewSummaryCardProps> = ({
    review,
    starCount,
    mediaDate,
    mediaPosterPath,
    mediaTitle,
    onPress,
}) => {
    const { width } = usePosterDimensions({ size: "tiny" });
    const styles = useStyles(createStyles, {
        starCount,
        posterWidth: width,
    });

    const ratingDisplayValue = review.rating
        ? ratingToStars(review.rating, starCount)
        : undefined;

    const releaseYear = mediaDate
        ? new Date(mediaDate).getFullYear()
        : undefined;

    const hasRating = ratingDisplayValue !== undefined;
    return (
        <Pressable onPress={onPress} style={styles.container}>
            <View style={styles.topContainer}>
                <Poster
                    imageUri={mediaPosterPath}
                    size="tiny"
                    asLink
                    removeMargin
                />
                <View style={styles.headingContainer}>
                    <View style={styles.headingTitleContainer}>
                        <Text
                            variant="heading"
                            style={styles.title}
                            numberOfLines={1}
                        >
                            {mediaTitle}
                        </Text>
                        <Text key="date" variant="label">
                            {releaseYear}
                        </Text>
                    </View>
                    {review.rating && (
                        <Rating
                            value={review.rating}
                            theme={{
                                icon: {
                                    size: Math.min(220 / starCount, 28),
                                },
                            }}
                            style={styles.stars}
                            max={starCount}
                            scale={AbsoluteRatingScale}
                        />
                    )}
                    {!(review.rating || review.description) && (
                        <View style={styles.compactInformationSection}>
                            <Text
                                variant="caption"
                                style={styles.numericRating}
                            >
                                {"Watched"}
                            </Text>
                            <Text variant="caption">
                                {review.date &&
                                    new Date(review.date).toDateString()}
                            </Text>
                        </View>
                    )}
                </View>
            </View>
            {!!review.description && (
                <View style={styles.body}>
                    <View style={styles.bodyDecoration}>
                        <Text
                            variant="heading"
                            adjustsFontSizeToFit
                            numberOfLines={1}
                            style={styles.numericRating}
                        >
                            {ratingDisplayValue
                                ? `${ratingDisplayValue}/${starCount}`
                                : "Watched"}
                        </Text>
                    </View>
                    <Text numberOfLines={3} style={styles.description}>
                        {review.description}
                    </Text>
                </View>
            )}
            {hasRating && (
                <View style={styles.informationSection}>
                    {review.description ? (
                        <View />
                    ) : (
                        <View style={styles.altInformationInnerContainer}>
                            <Text
                                variant="heading"
                                adjustsFontSizeToFit
                                numberOfLines={1}
                                style={[styles.numericRating, styles.altRating]}
                            >
                                {ratingDisplayValue
                                    ? `${ratingDisplayValue}/${starCount}`
                                    : "Watched"}
                            </Text>
                        </View>
                    )}

                    <Text variant="caption">
                        {review.date && new Date(review.date).toDateString()}
                    </Text>
                </View>
            )}
        </Pressable>
    );
};

const createStyles = defineStyles(
    (
        { palette },
        {
            starCount,
            posterWidth,
        }: Pick<ReviewSummaryCardProps, "starCount"> & { posterWidth: number },
    ) => ({
        container: {
            flex: 1,
            marginTop: palette.spacing.tiny,
            marginBottom: palette.spacing.small,
            backgroundColor: palette.color.surface,
            borderRadius: palette.border.radius.loose,
            padding: palette.spacing.small,
        },
        topContainer: {
            flexDirection: "row",
            alignItems: "center",
        },
        headingContainer: {
            flex: 1,
            gap: palette.spacing.small,
            marginLeft: palette.spacing.small,
            marginRight: palette.spacing.tiny,
        },
        headingTitleContainer: {
            flexDirection: "row",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: palette.spacing.small,
        },
        title: {
            flexShrink: 1,
        },
        stars: {
            marginHorizontal: -1,
            justifyContent: starCount >= 10 ? "space-between" : "flex-start",
        },
        body: {
            marginTop: palette.spacing.small,
            flexDirection: "row",
        },
        bodyDecoration: {
            width: posterWidth + 2,
            paddingHorizontal: 1,
            marginRight: palette.spacing.tiny,
            alignItems: "center",
        },
        numericRating: {
            color: palette.color.mutedForeground,
        },
        description: {
            flexShrink: 1,
            marginLeft: palette.spacing.tiny,
        },
        informationSection: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: palette.spacing.medium,
            marginBottom: palette.spacing.small,
            marginLeft: palette.spacing.small,
            marginRight: palette.spacing.tiny,
        },
        compactInformationSection: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: palette.spacing.small,
            marginRight: palette.spacing.tiny,
        },
        altInformationInnerContainer: {
            flexDirection: "row",
            alignItems: "flex-end",
            paddingBottom: 3,
        },
        altRating: {
            width: 40,
            marginRight: palette.spacing.small,
            marginBottom: -3,
        },
    }),
);
