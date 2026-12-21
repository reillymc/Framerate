import type { FC } from "react";
import { Platform } from "react-native";
import { Stack } from "expo-router/stack";

import { useDefaultScreenOptions } from "@/hooks";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "index",
};

const modalPresentation = Platform.OS === "ios" ? "formSheet" : "modal";

const ShowsStack: FC = () => {
    const screenOptions = useDefaultScreenOptions();

    return (
        <Stack screenOptions={screenOptions}>
            <Stack.Screen name="index" />
            <Stack.Screen name="[showId]/index" />
            <Stack.Screen name="watches" />
            <Stack.Screen name="browse" />
            <Stack.Screen
                name="[showId]/watches/new"
                options={{
                    presentation: modalPresentation,
                    contentStyle: { backgroundColor: "transparent" },
                }}
            />
            <Stack.Screen
                name="watches/[reviewId]/index"
                options={{ headerLargeTitleEnabled: false }}
            />
            <Stack.Screen
                name="watches/[reviewId]/edit"
                options={{
                    presentation: modalPresentation,
                }}
            />
            <Stack.Screen name="watchlist" />
            <Stack.Screen
                name="[showId]/seasons/[seasonNumber]/index"
                options={{ headerLargeTitleEnabled: false }}
            />
            <Stack.Screen
                name="[showId]/seasons/[seasonNumber]/watches/new"
                options={{
                    presentation: modalPresentation,
                    contentStyle: { backgroundColor: "transparent" },
                }}
            />
            <Stack.Screen name="seasons/watches/[reviewId]/index" />
            <Stack.Screen
                name="seasons/watches/[reviewId]/edit"
                options={{
                    presentation: modalPresentation,
                    contentStyle: { backgroundColor: "transparent" },
                }}
            />
            <Stack.Screen name="collections/index" />
            <Stack.Screen name="collections/[collectionId]/index" />
            <Stack.Screen
                name="collections/new"
                options={{
                    presentation: modalPresentation,
                    contentStyle: { backgroundColor: "transparent" },
                }}
            />
            <Stack.Screen
                name="collections/[collectionId]/edit"
                options={{
                    presentation: modalPresentation,
                    contentStyle: { backgroundColor: "transparent" },
                }}
            />
        </Stack>
    );
};

export default ShowsStack;
