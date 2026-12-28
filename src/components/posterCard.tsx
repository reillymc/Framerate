import type { FC } from "react";
import { Pressable, View } from "react-native";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { useAppTheme } from "@/theme";

import { Poster, type PosterProps } from "./poster/poster";

interface PosterCardProps
    extends Pick<PosterProps, "onPress" | "heading" | "asLink"> {
    subHeading?: string;
    imageUri?: string;
}

export const PosterCard: FC<PosterCardProps> = ({
    heading,
    subHeading,
    imageUri,
    asLink,
    onPress,
}) => {
    const palette = usePalette();
    const appTheme = useAppTheme();

    return (
        <Pressable
            style={{
                paddingTop: palette.spacing.medium,
                flexDirection: "row",
                paddingHorizontal: appTheme.page.horizontal,
                backgroundColor: palette.color.background,
            }}
            onPress={onPress}
        >
            <Poster imageUri={imageUri} size="tiny" asLink={asLink} />
            <View style={{ flexShrink: 1 }}>
                <Text variant="heading" numberOfLines={2}>
                    {heading}
                </Text>
                {subHeading && <Text variant="caption">{subHeading}</Text>}
            </View>
        </Pressable>
    );
};
