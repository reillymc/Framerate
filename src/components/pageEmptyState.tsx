import type { FC } from "react";
import {
    EmptyState,
    type EmptyStateProps,
} from "@reillymc/react-native-components/feedback";

import { defineStyles, useStyles } from "@/theme";

export const PageEmptyState: FC<EmptyStateProps> = ({ style, ...props }) => {
    const styles = useStyles(createStyles);

    return <EmptyState {...props} style={[styles.container, style]} />;
};

const createStyles = defineStyles(({ appTheme, palette }) => ({
    container: {
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        paddingHorizontal: appTheme.page.horizontal,
        backgroundColor: palette.color.background,
    },
}));
