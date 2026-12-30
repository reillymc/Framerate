import type { FC, ReactNode } from "react";
import { useWindowDimensions, View } from "react-native";

import { usePageWidth } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

interface SeasonEpisodeScaffoldProps {
    details: ReactNode;
    footer?: ReactNode;
    image: ReactNode;
    overview?: ReactNode;
}

export const SeasonEpisodeScaffold: FC<SeasonEpisodeScaffoldProps> = ({
    details,
    footer,
    image,
    overview,
}) => {
    const { fontScale } = useWindowDimensions();
    const width = usePageWidth();
    const styles = useStyles(createStyles, { fontScale, width });

    return (
        <View style={styles.episode}>
            <View style={styles.episodeInnerContainer}>
                <View style={styles.episodeImage}>{image}</View>
                <View style={styles.episodeDetails}>{details}</View>
            </View>
            {!!overview && overview}
            {footer}
        </View>
    );
};

const createStyles = defineStyles(
    (
        { palette, appTheme },
        { fontScale, width }: { fontScale: number; width: number },
    ) => {
        const imageAspect = 5 / 7;
        const imageWidth = Math.floor(width * (2 / 5));
        const imageHeight = Math.floor(imageWidth * imageAspect * fontScale);

        return {
            episode: {
                marginVertical: palette.spacing.medium,
                paddingHorizontal: appTheme.page.horizontal,
                gap: palette.spacing.small,
            },
            episodeImage: {
                width: imageWidth,
                height: imageHeight,
                borderRadius: palette.border.radius.regular,
                overflow: "hidden",
            },
            episodeInnerContainer: {
                flexDirection: "row",
            },
            episodeDetails: {
                flex: 1,
                marginLeft: palette.spacing.small,
                justifyContent: "space-between",
            },
        };
    },
);
