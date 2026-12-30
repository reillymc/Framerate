import type { FC } from "react";
import { Rating } from "@reillymc/react-native-components/display";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

import { hasRating, ratingToStars } from "../helpers";
import { AbsoluteRatingScale, type Review } from "../models";
import { ReviewTimelineItemScaffold } from "./reviewTimelineItemScaffold";

interface ReviewTimelineItemProps {
    review: Review;
    starCount: number;
    hideTimeline?: boolean;
    onPress: () => void;
}

export const ReviewTimelineItem: FC<ReviewTimelineItemProps> = ({
    review,
    starCount,
    hideTimeline,
    onPress,
}) => {
    const styles = useStyles(createStyles);

    const date = review.date ? new Date(review.date) : undefined;

    return (
        <ReviewTimelineItemScaffold
            hideTimeline={hideTimeline}
            onPress={onPress}
            date={
                date ? (
                    <>
                        <Text variant="caption" style={styles.date}>
                            {date.toLocaleString("default", {
                                month: "2-digit",
                                day: "2-digit",
                            })}
                        </Text>
                        <Text style={styles.dateYear}>
                            {date.getFullYear()}
                        </Text>
                    </>
                ) : (
                    <Text style={styles.datePlaceholder}>...</Text>
                )
            }
            header={
                <>
                    {hasRating(review.rating) && (
                        <Rating
                            value={review.rating}
                            scale={AbsoluteRatingScale}
                            max={starCount}
                            theme={{
                                icon: {
                                    size: Math.min(200 / starCount, 28),
                                },
                            }}
                        />
                    )}

                    <Text
                        variant="heading"
                        adjustsFontSizeToFit
                        minimumFontScale={0.5}
                        numberOfLines={1}
                        style={
                            hasRating(review.rating)
                                ? styles.numericRating
                                : undefined
                        }
                    >
                        {hasRating(review.rating)
                            ? `${ratingToStars(review.rating, starCount)}/${starCount}`
                            : "Watched"}
                    </Text>
                </>
            }
            body={
                <Text numberOfLines={5} style={styles.description}>
                    {review.description}
                </Text>
            }
        />
    );
};

const createStyles = defineStyles(({ palette }) => ({
    date: {
        color: palette.color.primary,
        fontWeight: "800",
    },
    dateYear: {
        color: palette.color.primary,
        fontWeight: "600",
    },
    datePlaceholder: {
        color: palette.color.mutedForeground,
        fontWeight: "600",
        marginTop: palette.spacing.small,
        marginBottom: palette.spacing.tiny,
    },
    numericRating: {
        flex: 1,
        textAlign: "right",
    },
    description: {
        flexShrink: 1,
    },
}));
