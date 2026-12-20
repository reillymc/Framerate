import { type FC, useMemo } from "react";
import { Image, Pressable, StyleSheet } from "react-native";
import { Text } from "@reillymc/react-native-components/typography";

import { type AppStylesContext, useStyles } from "@/theme";

import { ImageResources } from "../../assets/images";

interface LogoProps {
    size?: "small" | "medium" | "large";
    onPress?: () => void;
    withTitle?: boolean;
}

export const Logo: FC<LogoProps> = ({
    size = "medium",
    onPress,
    withTitle,
}) => {
    const iconSize = useMemo(() => {
        switch (size) {
            case "small":
                return 40;
            case "medium":
                return 60;
            case "large":
                return 80;
        }
    }, [size]);

    const styles = useStyles(createStyles);

    return (
        <Pressable
            onPress={onPress}
            style={styles.logoContainer}
            disabled={!onPress}
        >
            <Image
                source={ImageResources.splash}
                style={{ width: iconSize, height: iconSize }}
            />
            {withTitle && <Text variant="display">Framerate</Text>}
        </Pressable>
    );
};
const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        logoContainer: {
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.small,
        },
    });
