import type { FC, ReactNode } from "react";
import { Pressable, type StyleProp, View, type ViewStyle } from "react-native";
import { usePalette } from "@reillymc/react-native-components/theme";

import { type PosterSize, usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

interface PosterArtworkState {
    width: number;
    height: number;
    radius: number;
    pressed: boolean;
}

interface PosterScaffoldProps {
    size?: PosterSize;
    teaseSpacing?: boolean;
    removeMargin?: boolean;
    style?: StyleProp<ViewStyle>;
    onPress?: () => void;
    renderArtwork: (state: PosterArtworkState) => ReactNode;
    heading?: ReactNode;
    subHeading?: ReactNode;
}

export const PosterScaffold: FC<PosterScaffoldProps> = ({
    size = "large",
    teaseSpacing = false,
    removeMargin = false,
    style,
    onPress,
    renderArtwork,
    heading,
    subHeading,
}) => {
    const palette = usePalette();
    const { height, width, gap } = usePosterDimensions({ size, teaseSpacing });
    const radius = ["small", "tiny"].includes(size)
        ? palette.border.radius.regular
        : palette.border.radius.loose;
    const styles = useStyles(createStyles, {
        width,
        gap,
        radius,
        removeMargin,
    });

    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            style={({ pressed }) => [
                styles.container,
                style,
                pressed && { backgroundColor: palette.color.background },
            ]}
        >
            {({ pressed }) => (
                <>
                    {renderArtwork({ width, height, radius, pressed })}
                    {!!heading && (
                        <View>
                            <View
                                style={[
                                    styles.contentDecorator,
                                    pressed && { opacity: 0.5 },
                                ]}
                            />
                            <View
                                style={[
                                    styles.contentContainer,
                                    pressed && { opacity: 0.5 },
                                ]}
                            >
                                {heading}
                            </View>
                        </View>
                    )}
                    {!!subHeading && (
                        <View>
                            <View
                                style={[
                                    styles.contentDecorator,
                                    { opacity: 0 },
                                ]}
                            />
                            <View
                                style={[
                                    styles.contentContainer,
                                    pressed && { opacity: 0.5 },
                                ]}
                            >
                                {subHeading}
                            </View>
                        </View>
                    )}
                </>
            )}
        </Pressable>
    );
};

const createStyles = defineStyles(
    (
        { palette },
        {
            width,
            gap,
            radius,
            removeMargin,
        }: {
            width: number;
            gap: number;
            radius: number;
            removeMargin: boolean;
        },
    ) => ({
        container: {
            marginBottom: removeMargin
                ? undefined
                : palette.spacing.small + palette.spacing.tiny,
            width,
            marginRight: removeMargin ? undefined : gap,
            borderRadius: radius,
        },
        contentContainer: {
            paddingTop: palette.spacing.small,
            paddingLeft: palette.spacing.medium,
            paddingRight: palette.spacing.small,
        },
        contentDecorator: {
            backgroundColor: palette.color.surface,
            width: 4,
            borderRadius: 4,
            position: "absolute",
            top: 6,
            bottom: 0,
        },
    }),
);
