import { type PosterSize, usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

export const usePosterGridLayout = (size: PosterSize) => {
    const { displayCount, configuration } = usePosterDimensions({ size });
    const styles = useStyles(createStyles);

    return {
        columnCount: Math.max(displayCount ?? 1, 1),
        configuration,
        contentContainerStyle: styles.list,
    };
};

const createStyles = defineStyles(({ palette }) => ({
    list: {
        paddingTop: palette.spacing.medium,
        paddingBottom: palette.spacing.large,
    },
}));
