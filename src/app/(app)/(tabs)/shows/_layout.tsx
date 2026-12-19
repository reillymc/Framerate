import type { FC } from "react";
import { Platform } from "react-native";
import { Stack } from "expo-router";

import { useDefaultScreenOptions } from "@/hooks";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "index",
};

const ShowsStack: FC = () => {
    const screenOptions = useDefaultScreenOptions();

    return (
        <Stack screenOptions={screenOptions}>
            <Stack.Screen name="index" />
            <Stack.Screen name="show" />
            <Stack.Screen name="watches" />
            <Stack.Screen name="browse" />
            <Stack.Screen
                name="editWatch"
                options={{
                    presentation: Platform.OS === "ios" ? "formSheet" : "modal",
                }}
            />
            <Stack.Screen name="watchlist" />
            <Stack.Screen
                name="season/editWatch"
                options={{
                    presentation: Platform.OS === "ios" ? "formSheet" : "modal",
                }}
            />
            <Stack.Screen name="collections" />
            <Stack.Screen name="collection" />
            <Stack.Screen
                name="editCollection"
                options={{
                    presentation: "modal",
                }}
            />
        </Stack>
    );
};

export default ShowsStack;
