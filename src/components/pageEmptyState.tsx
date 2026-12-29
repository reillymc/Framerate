import {
    EmptyState,
    type EmptyStateProps,
} from "@reillymc/react-native-components/feedback";

import { defineStyles, useStyles } from "@/theme";

export const PageEmptyState = <G extends string>({
    style,
    ...props
}: EmptyStateProps<G>) => {
    const styles = useStyles(createStyles);

    return <EmptyState {...props} style={[styles.container, style]} />;
};

const createStyles = defineStyles(({ appTheme, palette }) => ({
    container: {
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom,
        backgroundColor: palette.color.background,
    },
}));
