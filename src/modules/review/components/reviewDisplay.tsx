import type { FC } from "react";
import { StyleSheet } from "react-native";
import { Rating } from "@reillymc/react-native-components/display";
import { Text } from "@reillymc/react-native-components/typography";

import { displayFull } from "@/helpers/dateHelper";
import { type AppStylesContext, useStyles } from "@/theme";

import { AbsoluteRatingScale, type Review } from "../models";

interface ReviewDisplayProps {
    review: Review;
    starCount: number;
}

export const ReviewDisplay: FC<ReviewDisplayProps> = ({
    review,
    starCount,
}) => {
    const styles = useStyles(createStyles);

    return (
        <>
            {!!review.rating && (
                <Rating
                    value={review.rating}
                    style={styles.ratingDisplay}
                    scale={AbsoluteRatingScale}
                    max={starCount}
                    theme={{ icon: { size: Math.min(220 / starCount, 28) } }}
                />
            )}
            {!!review.title && (
                <Text style={styles.informationSection}>{review.title}</Text>
            )}
            {!!review.description && (
                <Text style={styles.informationSection}>
                    {review.description}
                </Text>
            )}
            <Text variant="body" style={styles.informationSection}>
                <Text variant="body">Watched </Text>
                {review.date && (
                    <>
                        <Text variant="body">on </Text>
                        {displayFull(review.date)}
                    </>
                )}
                {!!review.venue && (
                    <>
                        <Text variant="body"> at </Text>
                        {review.venue}
                    </>
                )}
                {review.company?.length ? (
                    <Text variant="body"> with:</Text>
                ) : (
                    "."
                )}
            </Text>
            {!!review.company?.length &&
                review.company?.map(({ companyId, firstName, lastName }) => (
                    <Text key={companyId} variant="body">
                        {`    - ${firstName ?? "..."} ${lastName ?? "..."}`}
                    </Text>
                ))}
        </>
    );
};

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        container: {
            paddingHorizontal: spacing.pageHorizontal,
            paddingTop: spacing.pageTop,
            paddingBottom: spacing.large,
        },
        ratingDisplay: {
            justifyContent: "center",
            marginBottom: spacing.large,
        },
        informationSection: {
            marginBottom: spacing.large,
        },
    });
