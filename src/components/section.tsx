import type { FC, ReactNode } from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";
import type { Href } from "expo-router";

import { defineStyles, useStyles } from "@/theme";

import { SectionHeading } from "./sectionHeading";

interface SectionProps {
    title: string | undefined;
    href?: Href;
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
}

export const Section: FC<SectionProps> = ({ title, href, children, style }) => {
    const styles = useStyles(createStyles);

    return (
        <View style={[styles.section, style]}>
            <SectionHeading title={title} href={href} />
            {children}
        </View>
    );
};

interface SectionContentProps {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
}

export const SectionContent: FC<SectionContentProps> = ({
    children,
    style,
}) => {
    const styles = useStyles(createStyles);

    return <View style={[styles.content, style]}>{children}</View>;
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    section: {
        marginBottom: palette.spacing.medium,
        gap: palette.spacing.small,
    },
    content: {
        paddingHorizontal: appTheme.page.horizontal,
        gap: palette.spacing.large,
    },
}));
