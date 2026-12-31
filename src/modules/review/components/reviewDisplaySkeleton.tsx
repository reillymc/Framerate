import type { FC } from "react";
import { View } from "react-native";

import { TextSkeleton } from "@/components";
import { defineStyles, useStyles } from "@/theme";

export const ReviewDisplaySkeleton: FC = () => {
    const styles = useStyles(createStyles);

    return (
        <View>
            <View style={styles.rating}>
                <TextSkeleton variant="heading" width={180} />
            </View>
            <View style={styles.section}>
                <TextSkeleton variant="body" width="100%" />
                <TextSkeleton variant="body" width="76%" />
            </View>
            <View style={styles.section}>
                <TextSkeleton variant="body" width="55%" />
            </View>
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    rating: {
        alignItems: "center",
        marginBottom: palette.spacing.large,
    },
    section: {
        gap: palette.spacing.small,
        marginBottom: palette.spacing.large,
    },
}));
