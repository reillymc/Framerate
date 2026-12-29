import type { FC } from "react";
import { ScrollView, type StyleProp, type ViewStyle } from "react-native";

import type { PosterSize } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import { PosterSkeleton } from "./posterSkeleton";

interface PosterRowSkeletonProps {
    count?: number;
    size?: PosterSize;
    style?: StyleProp<ViewStyle>;
    subHeading?: boolean;
    teaseSpacing?: boolean;
}

export const PosterRowSkeleton: FC<PosterRowSkeletonProps> = ({
    count = 3,
    size = "medium",
    style,
    subHeading = false,
    teaseSpacing = false,
}) => {
    const styles = useStyles(createStyles);
    const keys = Array.from({ length: count }, (_, index) => `poster-${index}`);

    return (
        <ScrollView
            horizontal
            scrollEnabled={false}
            showsHorizontalScrollIndicator={false}
            style={[styles.row, style]}
            contentContainerStyle={styles.content}
        >
            {keys.map((key) => (
                <PosterSkeleton
                    key={key}
                    size={size}
                    subHeading={subHeading}
                    teaseSpacing={teaseSpacing}
                    heading
                />
            ))}
        </ScrollView>
    );
};

const createStyles = defineStyles(({ appTheme }) => ({
    row: {
        overflow: "visible",
    },
    content: {
        paddingHorizontal: appTheme.page.horizontal,
    },
}));
