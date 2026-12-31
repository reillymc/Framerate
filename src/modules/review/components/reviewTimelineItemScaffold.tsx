import type { FC, ReactNode } from "react";
import { Pressable, View } from "react-native";

import { defineStyles, useStyles } from "@/theme";

interface ReviewTimelineItemScaffoldProps {
    body: ReactNode;
    date: ReactNode;
    header: ReactNode;
    hideTimeline?: boolean;
    onPress?: () => void;
}

export const ReviewTimelineItemScaffold: FC<
    ReviewTimelineItemScaffoldProps
> = ({ body, date, header, hideTimeline, onPress }) => {
    const styles = useStyles(createStyles);

    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            style={styles.container}
        >
            <View style={styles.timelineContainer}>
                <View style={styles.dateContainer}>{date}</View>
                <View style={styles.timelineClip}>
                    {!hideTimeline && <View style={styles.timeline} />}
                </View>
            </View>
            <View style={styles.reviewContainer}>
                <View style={styles.topContainer}>{header}</View>
                <View style={styles.bodyContainer}>{body}</View>
            </View>
        </Pressable>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    container: {
        flex: 1,
        flexDirection: "row",
    },
    timelineContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: 56,
    },
    timelineClip: {
        width: 2,
        flex: 1,
        overflow: "hidden",
    },
    timeline: {
        borderColor: palette.color.primary,
        width: 1,
        flex: 1,
        borderWidth: palette.border.width.regular,
        borderStyle: "dashed",
        marginTop: -1,
    },
    dateContainer: {
        alignItems: "center",
        justifyContent: "center",
        padding: palette.spacing.tiny,
    },
    reviewContainer: {
        marginBottom: palette.spacing.large * 2,
        flex: 1,
    },
    topContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: palette.spacing.tiny,
        paddingTop: 10,
    },
    bodyContainer: {
        marginTop: palette.spacing.small,
        flexDirection: "row",
    },
}));
