import type { FC, PropsWithChildren } from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";
import { Link } from "expo-router";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import type { PosterSize } from "@/hooks";

import { TmdbImage } from "../tmdbImage";
import { PosterScaffold } from "./posterScaffold";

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
    imageUri,
    asLink,
    size = "large",
    ...props
}) => {
    const palette = usePalette();

    return (
        <PosterScaffold
            size={size}
            {...props}
            renderArtwork={({ width, height, radius, pressed }) => (
                <Wrapper asLink={asLink}>
                    {imageUri ? (
                        <TmdbImage
                            path={imageUri}
                            type="poster"
                            size={size}
                            style={{
                                height,
                                width,
                                borderRadius: radius,
                                backgroundColor: palette.color.inset,
                                opacity: pressed ? 0.85 : 1,
                            }}
                        />
                    ) : (
                        <View
                            style={{
                                height,
                                width,
                                borderRadius: radius,
                                backgroundColor: palette.color.inset,
                                opacity: pressed ? 0.85 : 1,
                            }}
                        />
                    )}
                </Wrapper>
            )}
            heading={
                heading ? (
                    <Text
                        variant={size === "large" ? "heading" : "label"}
                        numberOfLines={2}
                    >
                        {heading}
                    </Text>
                ) : undefined
            }
            subHeading={
                subHeading ? (
                    <Text variant="caption" numberOfLines={2}>
                        {subHeading}
                    </Text>
                ) : undefined
            }
        />
    );
};

const Wrapper: FC<PropsWithChildren<{ asLink?: boolean }>> = ({
    asLink,
    children,
}) => (asLink ? <Link.AppleZoom>{children}</Link.AppleZoom> : children);
