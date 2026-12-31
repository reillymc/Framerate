import "react-native-reanimated";

import { type FC, StrictMode, useEffect } from "react";
import { AppState, Platform, useWindowDimensions } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
    hideAsync,
    preventAutoHideAsync,
    setOptions,
} from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import NetInfo from "@react-native-community/netinfo";
import { usePalette } from "@reillymc/react-native-components/theme";
import {
    focusManager,
    onlineManager,
    type QueryClient,
    QueryErrorResetBoundary,
    useIsRestoring,
    useQueryClient,
} from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import {
    type Theme as RnTheme,
    ThemeProvider as RnThemeProvider,
} from "expo-router/react-navigation";
import { Stack } from "expo-router/stack";

import {
    RouteErrorBoundary,
    ServiceProvider,
    ToastProvider,
} from "@/components";
import { useColorScheme } from "@/hooks";
import { useAppFonts } from "@/hooks/useAppFonts";
import { SessionProvider, useSession } from "@/modules/auth";
import {
    persister,
    QUERY_CACHE_MAX_AGE_MS,
    queryClient,
} from "@/services/queryClient";
import {
    AppThemeProvider,
    createAppPaletteOverrides,
    createAppThemeOverrides,
} from "@/theme";

import appConfig from "../../app.json" with { type: "json" };
import { Dosis } from "../../assets/fonts/fonts.json" with { type: "json" };

// biome-ignore lint/style/useComponentExportOnlyModules: Expo Router configuration export
// biome-ignore lint/style/useNamingConvention: Expo Router reserved export name
export const unstable_settings = {
    screenErrorBoundary: RouteErrorBoundary,
};

setOptions({
    duration: 250,
    fade: true,
});

preventAutoHideAsync().catch(() => {
    // Splash screen control is not available in every environment (for example web).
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

const QueryDevTools: FC = () => {
    const queryClient = useQueryClient();
    return DevToolsBubble ? <DevToolsBubble queryClient={queryClient} /> : null;
};

const PersistedRoot: FC<{
    colorScheme: "light" | "dark";
    fontsLoaded: boolean;
}> = ({ colorScheme, fontsLoaded }) => {
    const { isLoading } = useSession();

    if (isLoading) return null;

    return (
        <PersistQueryClientProvider
            client={queryClient}
            persistOptions={{
                persister,
                buster: appConfig.expo.version,
                maxAge: QUERY_CACHE_MAX_AGE_MS,
                // Paused mutations need registered defaults to survive a
                // restart. Only query data is persisted for now.
                dehydrateOptions: {
                    shouldDehydrateMutation: () => false,
                },
            }}
        >
            <QueryErrorResetBoundary>
                <ServiceProvider>
                    <RootNavigator
                        colorScheme={colorScheme}
                        fontsLoaded={fontsLoaded}
                    />
                </ServiceProvider>
            </QueryErrorResetBoundary>
            {__DEV__ && <QueryDevTools />}
        </PersistQueryClientProvider>
    );
};

const RootNavigator: FC<{
    colorScheme: "light" | "dark";
    fontsLoaded: boolean;
}> = ({ colorScheme, fontsLoaded }) => {
    const palette = usePalette();
    const { accessToken, userId, isLoading } = useSession();
    const isRestoring = useIsRestoring();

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

    const isAuthenticated = Boolean(accessToken && userId);

    useEffect(() => {
        if (fontsLoaded && !isLoading && !isRestoring) {
            hideAsync().catch(() => {
                // Splash screen control is not available in every environment.
            });
        }
    }, [fontsLoaded, isLoading, isRestoring]);

    if (!fontsLoaded || isLoading || isRestoring) {
        return null;
    }

    return (
        <RnThemeProvider value={navigationTheme}>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <StatusBar style="auto" animated />
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Protected
                        guard={isAuthenticated}
                        redirectTo={{ name: "(auth)" }}
                    >
                        <Stack.Screen name="index" />
                        <Stack.Screen name="(app)" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={!isAuthenticated}
                        redirectTo={{ name: "(app)" }}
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
        return onlineManager.setEventListener((setOnline) =>
            NetInfo.addEventListener((state) => {
                setOnline(!!state.isConnected);
            }),
        );
    }, []);

    useEffect(() => {
        if (Platform.OS === "web") return;

        const subscription = AppState.addEventListener("change", (state) => {
            focusManager.setFocused(state === "active");
        });

        return () => {
            subscription.remove();
            focusManager.setFocused(undefined);
        };
    }, []);

    const scheme = colorScheme === "dark" ? "dark" : "light";
    const palette = createAppPaletteOverrides({
        colorScheme: scheme,
        fontScale,
        fontFamily: Dosis,
    });

    return (
        <StrictMode>
            <SessionProvider>
                <AppThemeProvider
                    palette={palette}
                    theme={createAppThemeOverrides}
                >
                    <ToastProvider>
                        <PersistedRoot
                            colorScheme={scheme}
                            fontsLoaded={fontsLoaded}
                        />
                    </ToastProvider>
                </AppThemeProvider>
            </SessionProvider>
        </StrictMode>
    );
}
