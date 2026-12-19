import { DeviceType, deviceType } from "expo-device";
import { Redirect, Stack } from "expo-router";

import { useDefaultScreenOptions } from "@/hooks";
import { useSession } from "@/modules/auth";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "(tabs)",
};

const RootLayoutNavigator = () => {
    const { session, userId, isLoading } = useSession();

    const screenOptions = useDefaultScreenOptions();

    if (isLoading) {
        return null;
    }

    if (!(session && userId)) {
        return <Redirect href="/(auth)" />;
    }

    return (
        <Stack screenOptions={screenOptions}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
                name="profile"
                options={{
                    presentation:
                        // TODO: modal is currently overflowing on iPad - possibly RN bug
                        deviceType === DeviceType.PHONE
                            ? "modal"
                            : "containedModal",
                }}
            />
            <Stack.Screen
                name="administration"
                options={{ presentation: "modal" }}
            />
            <Stack.Screen name="credits" options={{ presentation: "modal" }} />
            <Stack.Screen
                name="selectionModal"
                options={{
                    presentation: "formSheet",
                    sheetAllowedDetents: [0.5, 1.0],
                    sheetGrabberVisible: true,
                    sheetExpandsWhenScrolledToEdge: true,
                }}
            />
        </Stack>
    );
};

export default RootLayoutNavigator;
