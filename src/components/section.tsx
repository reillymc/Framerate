import type { FC, ReactNode } from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";
import type { Href } from "expo-router";

import { type AppStylesContext, useStyles } from "@/theme";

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

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        section: {
            marginBottom: spacing.medium,
            gap: spacing.small,
        },
        content: {
            paddingHorizontal: spacing.pageHorizontal,
            gap: spacing.large,
        },
    });
