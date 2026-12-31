import { type StyleProp, View, type ViewStyle } from "react-native";
import { useComponentThemes } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { Skeleton } from "./skeleton";
import { TextSkeleton } from "./textSkeleton";

interface InputSkeletonProps {
    label?: string | boolean;
    style?: StyleProp<ViewStyle>;
    variant?: "regular" | "compact";
}

export const InputSkeleton = ({
    label,
    style,
    variant = "regular",
}: InputSkeletonProps) => {
    const { field } = useComponentThemes();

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
            {!!label && (
                <View style={{ marginStart: field.surface.padding }}>
                    {typeof label === "string" ? (
                        <Text variant="label">{label}</Text>
                    ) : (
                        <TextSkeleton variant="label" width="25%" />
                    )}
                </View>
            )}
            <Skeleton
                height={field.surface.minHeight[variant]}
                radius={field.surface.borderRadius}
            />
        </View>
    );
};
