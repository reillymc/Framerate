import type { FC, PropsWithChildren } from "react";
import { Pressable, type StyleProp, View, type ViewStyle } from "react-native";
import { Link } from "expo-router";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { type PosterSize, usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import { TmdbImage } from "./tmdbImage";

export interface PosterProps {
    imageUri?: string;
    heading?: string;
    subHeading?: string;
    removeMargin?: boolean;
    teaseSpacing?: boolean;
    style?: StyleProp<ViewStyle>;
    size?: PosterSize;
    asLink?: boolean;
    onPress?: () => void;
}

export const Poster: FC<PosterProps> = ({
    heading,
    subHeading,
    style,
    imageUri,
    removeMargin = false,
    teaseSpacing = false,
    size = "large",
    asLink,
    onPress,
}) => {
    const { height, width, gap } = usePosterDimensions({ size, teaseSpacing });

    const styles = useStyles(createStyles, {
        width,
        size,
        gap,
        removeMargin,
    });
    const palette = usePalette();

    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            style={({ pressed }) => [
                styles.pressableContainer,
                style,
                pressed && { backgroundColor: palette.color.background },
            ]}
        >
            {({ pressed }) => (
                <>
                    <Wrapper asLink={asLink}>
                        <TmdbImage
                            path={imageUri}
                            type="poster"
                            style={{
                                height,
                                width,
                                borderRadius:
                                    styles.pressableContainer.borderRadius,
                                opacity: pressed ? 0.85 : 1,
                            }}
                        />
                    </Wrapper>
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
                                <Text
                                    variant={
                                        size === "large" ? "heading" : "label"
                                    }
                                    numberOfLines={2}
                                >
                                    {heading}
                                </Text>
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
                                <Text variant="caption" numberOfLines={2}>
                                    {subHeading}
                                </Text>
                            </View>
                        </View>
                    )}
                </>
            )}
        </Pressable>
    );
};

const Wrapper: FC<PropsWithChildren<{ asLink?: boolean }>> = ({
    asLink,
    children,
}) => (asLink ? <Link.AppleZoom>{children}</Link.AppleZoom> : children);

const createStyles = defineStyles(
    (
        { palette },
        {
            width,
            size,
            removeMargin,
            gap,
        }: { width: number; gap: number } & Pick<
            Required<PosterProps>,
            "size" | "removeMargin"
        >,
    ) => ({
        pressableContainer: {
            marginBottom: removeMargin
                ? undefined
                : palette.spacing.small + palette.spacing.tiny,
            width,
            marginRight: removeMargin ? undefined : gap,
            borderRadius: ["small", "tiny"].includes(size)
                ? palette.border.radius.regular
                : palette.border.radius.loose,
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
        contentItem: {
            flexDirection: "row",
        },
        contextMenu: {
            borderRadius: ["small", "tiny"].includes(size)
                ? palette.border.radius.regular
                : palette.border.radius.loose,
        },
    }),
);
