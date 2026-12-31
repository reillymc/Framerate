import { Platform } from "react-native";
import { DeviceType, deviceType } from "expo-device";
import { Stack } from "expo-router/stack";

import { useDefaultScreenOptions } from "@/hooks";
import { useSession } from "@/modules/auth";
import { useUser } from "@/modules/user";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "(tabs)",
};

const AppLayoutNavigator = () => {
    const screenOptions = useDefaultScreenOptions();
    const { userId } = useSession();
    const {
        data: user,
        isError: isUserError,
        isLoading: isLoadingUser,
    } = useUser(userId);

    const isAdmin = Boolean(user && "isAdmin" in user && user.isAdmin);

    return (
        <Stack screenOptions={screenOptions}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
                name="profile"
                options={{
                    presentation:
                        // TODO: modal is currently overflowing on iPad - possibly RN bug
                        Platform.OS === "ios" && deviceType === DeviceType.PHONE
                            ? "modal"
                            : "containedModal",
                }}
            />
            <Stack.Protected
                guard={isAdmin || isLoadingUser || isUserError}
                redirectTo={{ name: "(tabs)" }}
            >
                <Stack.Screen
                    name="administration"
                    options={{ presentation: "modal" }}
                />
            </Stack.Protected>
            <Stack.Screen name="credits" options={{ presentation: "modal" }} />
        </Stack>
    );
};

export default AppLayoutNavigator;
