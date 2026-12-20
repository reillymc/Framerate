import "react-native-reanimated";

import { type FC, StrictMode, useEffect, useMemo } from "react";
import { useWindowDimensions } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
    hideAsync,
    preventAutoHideAsync,
    setOptions,
} from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import NetInfo from "@react-native-community/netinfo";
import { usePalette } from "@reillymc/react-native-components/theme";
import { onlineManager } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import {
    type Theme as RnTheme,
    ThemeProvider as RnThemeProvider,
} from "expo-router/react-navigation";
import { Stack } from "expo-router/stack";

import { ServiceProvider } from "@/components";
import { useColorScheme } from "@/hooks";
import { useAppFonts } from "@/hooks/useAppFonts";
import { SessionProvider, useSession } from "@/modules/auth";
import { SelectionModalProvider } from "@/modules/selectionModal";
import { persister, queryClient } from "@/services/queryClient";
import {
    AppThemeProvider,
    createAppPaletteOverrides,
    createAppThemeOverrides,
} from "@/theme";

import { Dosis } from "../../assets/fonts/fonts.json" with { type: "json" };

setOptions({
    duration: 250,
    fade: true,
});

preventAutoHideAsync().catch(() => {
    // Splash screen control is not available in every environment (for example web).
});

let DevToolsBubble: FC<{ queryClient: typeof queryClient }> | undefined;
if (__DEV__) {
    try {
        DevToolsBubble =
            require("react-native-react-query-devtools").DevToolsBubble;
    } catch {
        console.debug("Unable to load React Query dev tools");
    }
}

const RootNavigator: FC<{
    colorScheme: "light" | "dark";
    fontsLoaded: boolean;
}> = ({ colorScheme, fontsLoaded }) => {
    const palette = usePalette();
    const { session, userId, isLoading } = useSession();

    const navigationTheme: RnTheme = useMemo(
        () => ({
            dark: colorScheme === "dark",
            colors: {
                background: palette.color.background,
                border: palette.color.border,
                card: palette.color.surface,
                notification: palette.color.primary,
                primary: palette.color.foreground,
                text: palette.color.foreground,
            },
            fonts: {
                regular: {
                    fontFamily: Dosis,
                    fontWeight: "400",
                },
                bold: {
                    fontFamily: Dosis,
                    fontWeight: "500",
                },
                medium: {
                    fontFamily: Dosis,
                    fontWeight: "600",
                },
                heavy: {
                    fontFamily: Dosis,
                    fontWeight: "700",
                },
            },
        }),
        [colorScheme, palette],
    );

    const isAuthenticated = Boolean(session && userId);

    useEffect(() => {
        if (fontsLoaded && !isLoading) {
            hideAsync().catch(() => {
                // Splash screen control is not available in every environment.
            });
        }
    }, [fontsLoaded, isLoading]);

    if (!fontsLoaded || isLoading) {
        return null;
    }

    return (
        <RnThemeProvider value={navigationTheme}>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <StatusBar style="auto" animated />
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Protected
                        guard={isAuthenticated}
                        redirectTo="/login"
                    >
                        <Stack.Screen name="index" />
                        <Stack.Screen name="(app)" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={!isAuthenticated}
                        redirectTo="/movies"
                    >
                        <Stack.Screen name="(auth)" />
                    </Stack.Protected>
                    <Stack.Screen name="+not-found" />
                </Stack>
            </GestureHandlerRootView>
        </RnThemeProvider>
    );
};

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const { fontScale } = useWindowDimensions();

    const fontsLoaded = useAppFonts();

    useEffect(() => {
        return NetInfo.addEventListener((state) => {
            const status = !!state.isConnected;
            onlineManager.setOnline(status);
        });
    }, []);

    const scheme = colorScheme === "dark" ? "dark" : "light";
    const palette = useMemo(
        () =>
            createAppPaletteOverrides({
                colorScheme: scheme,
                fontScale,
                fontFamily: Dosis,
            }),
        [fontScale, scheme],
    );

    return (
        <StrictMode>
            <PersistQueryClientProvider
                client={queryClient}
                persistOptions={{ persister }}
                onSuccess={() => queryClient.resumePausedMutations()}
            >
                <SessionProvider>
                    <ServiceProvider>
                        <AppThemeProvider
                            palette={palette}
                            theme={createAppThemeOverrides}
                        >
                            <SelectionModalProvider>
                                <RootNavigator
                                    colorScheme={scheme}
                                    fontsLoaded={fontsLoaded}
                                />
                            </SelectionModalProvider>
                        </AppThemeProvider>
                    </ServiceProvider>
                </SessionProvider>

                {__DEV__ && DevToolsBubble && (
                    <DevToolsBubble queryClient={queryClient} />
                )}
            </PersistQueryClientProvider>
        </StrictMode>
    );
}
