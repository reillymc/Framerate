import "react-native-reanimated";

import { type FC, StrictMode, useEffect, useMemo } from "react";
import { Platform, useWindowDimensions } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { setOptions } from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import { usePalette } from "@reillymc/react-native-components/theme";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { onlineManager, QueryClient } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import {
    type Theme as RnTheme,
    ThemeProvider as RnThemeProvider,
} from "expo-router/react-navigation";

import { ServiceProvider } from "@/components";
import { useColorScheme } from "@/hooks";
import { SessionProvider } from "@/modules/auth";
import {
    AppThemeProvider,
    createAppPaletteOverrides,
    createAppThemeOverrides,
} from "@/theme";

import { Dosis } from "../../assets/fonts/fonts.json" with { type: "json" };
import { version } from "../../package.json";

setOptions({
    duration: 250,
    fade: true,
});

let DevToolsBubble: FC<{ queryClient: QueryClient }> | undefined;
if (__DEV__) {
    try {
        DevToolsBubble =
            require("react-native-react-query-devtools").DevToolsBubble;
    } catch {
        console.debug("Unable to load React Query dev tools");
    }
}
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 15,
            gcTime: 1000 * 60 * 60 * 24, // 24 hours
            refetchOnMount: true,
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
        },
    },
});

const persister = createAsyncStoragePersister({
    storage: AsyncStorage,
    // Clear cache when app version is updated (avoid cache causing issues when breaking changes are introduced)
    key: `FRAMERATE-${version}-RQ-CACHE`,
    throttleTime: 3000,
});

const Navigation: FC<{ colorScheme: "light" | "dark" }> = ({ colorScheme }) => {
    const palette = usePalette();

    const navigationTheme: RnTheme = {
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
    };

    return (
        <RnThemeProvider value={navigationTheme}>
            <GestureHandlerRootView>
                <StatusBar style="auto" animated />
                <Slot />
            </GestureHandlerRootView>
        </RnThemeProvider>
    );
};

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const { fontScale } = useWindowDimensions();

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

    if (Platform.OS === "web") {
        // biome-ignore lint/correctness/useHookAtTopLevel: this condition won't change during runtime
        const [loaded] = useFonts({
            dosis: require("../../assets/fonts/Dosis.ttf"),
            // biome-ignore lint/style/useNamingConvention: must match the Octicons font family name
            Octicons: require("@react-native-vector-icons/octicons/fonts/Octicons.ttf"),
        });

        if (!loaded) return null;
    }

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
                            <Navigation colorScheme={scheme} />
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
