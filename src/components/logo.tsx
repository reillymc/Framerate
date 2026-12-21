import type { FC } from "react";
import { Image, Pressable } from "react-native";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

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
    let iconSize = 60;
    if (size === "small") iconSize = 40;
    if (size === "large") iconSize = 80;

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
const createStyles = defineStyles(({ palette }) => ({
    logoContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.small,
    },
}));
