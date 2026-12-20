import { useMemo } from "react";
import { Platform } from "react-native";
import type { NativeStackNavigationOptions } from "expo-router";
import { usePalette } from "@reillymc/react-native-components/theme";

import { useAppTheme } from "@/theme";

export const useDefaultScreenOptions = (): NativeStackNavigationOptions => {
    const palette = usePalette();
    const appTheme = useAppTheme();

    return useMemo(
        () => ({
            headerLargeTitleShadowVisible: false,
            headerLargeTitleEnabled: true,
            headerTransparent: Platform.OS !== "android",
            headerShown: Platform.OS !== "web",
            headerLargeTitleStyle: {
                fontFamily: palette.font.family.sans,
            },
            headerBackTitleStyle: {
                fontFamily: palette.font.family.sans,
                fontWeight: "800",
                fontSize: palette.font.size.regular,
            },
            headerTitleStyle: {
                fontFamily: palette.font.family.sans,
                fontWeight: "800",
            },
            contentStyle: {
                paddingTop:
                    Platform.OS === "web"
                        ? 0
                        : appTheme.header.screenContentTop,
            },
        }),
        [palette, appTheme],
    );
};
