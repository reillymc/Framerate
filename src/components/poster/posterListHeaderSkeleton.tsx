import type { FC } from "react";
import { View } from "react-native";

import { usePosterSectionListLayout } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import { TextSkeleton } from "../textSkeleton";

export const PosterListHeaderSkeleton: FC = () => {
    const { heights, text } = usePosterSectionListLayout<never>();
    const styles = useStyles(createStyles, {
        listHeaderHeight: heights.listHeaderHeight,
        listHeaderLineHeight: text.listHeaderLineHeight,
    });

    return (
        <View style={styles.container}>
            <TextSkeleton variant="body" width="40%" style={styles.text} />
        </View>
    );
};

const createStyles = defineStyles(
    (
        { palette, appTheme },
        {
            listHeaderHeight,
            listHeaderLineHeight,
        }: {
            listHeaderHeight: number;
            listHeaderLineHeight: number;
        },
    ) => ({
        container: {
            width: "100%",
            height: listHeaderHeight,
            paddingHorizontal: appTheme.page.horizontal,
            paddingTop: palette.spacing.large,
            backgroundColor: palette.color.background,
        },
        text: {
            height: listHeaderLineHeight,
        },
    }),
);
