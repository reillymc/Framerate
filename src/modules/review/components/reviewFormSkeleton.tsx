import type { FC } from "react";

import {
    InputSkeleton,
    PageSkeletonContainer,
    ToggleInputSkeleton,
} from "@/components";
import { defineStyles, useStyles } from "@/theme";

export const ReviewFormSkeleton: FC = () => {
    const styles = useStyles(createStyles);

    return (
        <PageSkeletonContainer contentContainerStyle={styles.container}>
            <ToggleInputSkeleton label="Date" />
            <ToggleInputSkeleton label="Review" />
            <InputSkeleton label="Venue" />
            <InputSkeleton label="Company" />
        </PageSkeletonContainer>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        gap: palette.spacing.medium,
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom * 2,
    },
}));
