import type { FC } from "react";
import { ScrollView, type StyleProp, type ViewStyle } from "react-native";

import { defineStyles, useStyles } from "@/theme";

import { Skeleton } from "./skeleton";

interface TagListSkeletonProps {
    count?: number;
    style?: StyleProp<ViewStyle>;
}

const tagWidths = [72, 96, 64, 88, 80];

export const TagListSkeleton: FC<TagListSkeletonProps> = ({
    count = 4,
    style,
}) => {
    const styles = useStyles(createStyles);
    const keys = Array.from({ length: count }, (_, index) => `tag-${index}`);

    return (
        <ScrollView
            horizontal
            scrollEnabled={false}
            showsHorizontalScrollIndicator={false}
            style={styles.row}
            contentContainerStyle={[styles.content, style]}
        >
            {keys.map((key, index) => (
                <Skeleton
                    key={key}
                    width={tagWidths[index % tagWidths.length]}
                    height={32}
                    radius={styles.tagRadius.borderRadius}
                />
            ))}
        </ScrollView>
    );
};

const createStyles = defineStyles(({ appTheme, palette }) => ({
    row: {
        overflow: "visible",
    },
    content: {
        paddingHorizontal: appTheme.page.horizontal,
        gap: palette.spacing.small,
    },
    tagRadius: {
        borderRadius: palette.border.radius.loose,
    },
}));
