import { type StyleProp, View, type ViewStyle } from "react-native";
import {
    useComponentThemes,
    usePalette,
} from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { Skeleton } from "./skeleton";
import { TextSkeleton } from "./textSkeleton";

interface ToggleInputSkeletonProps {
    help?: boolean;
    label?: string | boolean;
    style?: StyleProp<ViewStyle>;
    variant?: "regular" | "compact";
}

export const ToggleInputSkeleton = ({
    help = false,
    label,
    style,
    variant = "regular",
}: ToggleInputSkeletonProps) => {
    const palette = usePalette();
    const { field, toggleIndicator, toggleInput } = useComponentThemes();
    const indicatorSize = toggleIndicator.surfaceSize[variant];
    const hasLabel = label !== false && label !== undefined;
    const descriptionInset = indicatorSize + toggleInput.label.gap;

    return (
        <View
            style={[
                {
                    alignSelf: "stretch",
                    minWidth: 0,
                    gap: field.label.gap,
                },
                style,
            ]}
        >
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: toggleInput.label.gap,
                }}
            >
                <Skeleton
                    width={indicatorSize}
                    height={indicatorSize}
                    radius={indicatorSize / 2}
                />
                {hasLabel &&
                    (typeof label === "string" ? (
                        <Text variant="label">{label}</Text>
                    ) : (
                        <TextSkeleton variant="label" width="40%" />
                    ))}
            </View>
            {help && (
                <View
                    style={{
                        marginStart: descriptionInset,
                        gap: palette.spacing.tiny,
                    }}
                >
                    <TextSkeleton variant="caption" width="85%" />
                    <TextSkeleton variant="caption" width="55%" />
                </View>
            )}
        </View>
    );
};
