import type { FC } from "react";
import { View } from "react-native";

import { TextSkeleton } from "@/components";
import { defineStyles, useStyles } from "@/theme";

import { ReviewTimelineItemScaffold } from "./reviewTimelineItemScaffold";

interface ReviewTimelineItemSkeletonProps {
    bodyWidth?: `${number}%`;
    hideTimeline?: boolean;
}

export const ReviewTimelineItemSkeleton: FC<
    ReviewTimelineItemSkeletonProps
> = ({ bodyWidth = "82%", hideTimeline }) => {
    const styles = useStyles(createStyles);

    return (
        <ReviewTimelineItemScaffold
            hideTimeline={hideTimeline}
            date={
                <View style={styles.date}>
                    <TextSkeleton variant="caption" width={32} />
                    <TextSkeleton variant="heading" width={40} />
                </View>
            }
            header={
                <View style={styles.header}>
                    <TextSkeleton variant="label" style={{ flex: 8 }} />
                    <TextSkeleton variant="heading" style={{ flex: 1 }} />
                </View>
            }
            body={
                <View style={styles.body}>
                    <TextSkeleton variant="body" width="100%" />
                    <TextSkeleton variant="body" width={bodyWidth} />
                </View>
            }
        />
    );
};

const createStyles = defineStyles(({ palette }) => ({
    date: {
        alignItems: "center",
        gap: palette.spacing.tiny,
    },
    header: {
        flexDirection: "row",
        gap: palette.spacing.medium,
    },
    body: {
        flex: 1,
        gap: palette.spacing.small,
    },
}));
