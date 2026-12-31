import type { FC } from "react";
import { Platform } from "react-native";
import { Stack } from "expo-router/stack";

import { useDefaultScreenOptions } from "@/hooks";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "login",
};

const AuthenticationStack: FC = () => {
    const screenOptions = useDefaultScreenOptions();

    return (
        <Stack screenOptions={screenOptions}>
            <Stack.Screen name="login" options={{ headerShown: false }} />
            <Stack.Screen
                name="register"
                options={{
                    presentation: Platform.OS === "ios" ? "formSheet" : "modal",
                }}
            />
            <Stack.Screen
                name="server"
                options={{
                    headerLargeTitleEnabled: false,
                    presentation:
                        Platform.OS === "web"
                            ? "transparentModal"
                            : "formSheet",
                    contentStyle: { backgroundColor: "transparent" },
                    sheetAllowedDetents: [0.26], // TODO: move to fitToContents when option no longer causes modal to take up whole screen
                }}
            />
        </Stack>
    );
};

export default AuthenticationStack;
