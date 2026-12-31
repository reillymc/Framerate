import type { FC, ReactNode } from "react";
import { Pressable, View } from "react-native";

import { defineStyles, useStyles } from "@/theme";

interface ReviewSummaryCardScaffoldProps {
    poster: ReactNode;
    header: ReactNode;
    body?: ReactNode;
    footer?: ReactNode;
    onPress?: () => void;
}

export const ReviewSummaryCardScaffold: FC<ReviewSummaryCardScaffoldProps> = ({
    poster,
    header,
    body,
    footer,
    onPress,
}) => {
    const styles = useStyles(createStyles);

    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            style={styles.container}
        >
            <View style={styles.topContainer}>
                {poster}
                <View style={styles.headingContainer}>{header}</View>
            </View>
            {!!body && <View style={styles.bodyContainer}>{body}</View>}
            {footer}
        </Pressable>
    );
};

const createStyles = defineStyles(({ palette }) => ({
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
    bodyContainer: {
        marginTop: palette.spacing.small,
        gap: palette.spacing.tiny,
    },
}));
