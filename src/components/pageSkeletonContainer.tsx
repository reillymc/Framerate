import type { FC, ReactNode } from "react";
import { ScrollView, type StyleProp, type ViewStyle } from "react-native";
import { usePalette } from "@reillymc/react-native-components/theme";

interface PageSkeletonContainerProps {
    children: ReactNode;
    contentContainerStyle?: StyleProp<ViewStyle>;
}

export const PageSkeletonContainer: FC<PageSkeletonContainerProps> = ({
    children,
    contentContainerStyle,
}) => {
    const palette = usePalette();

    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={contentContainerStyle}
            style={{
                flex: 1,
                backgroundColor: palette.color.background,
            }}
        >
            {children}
        </ScrollView>
    );
};
