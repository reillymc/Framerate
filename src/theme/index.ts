import { Platform } from "react-native";
import {
    type AppThemeFactory,
    createAppTheme,
    type Palette,
    type PaletteOverrides,
    type ThemeOverridesFactory,
} from "@reillymc/react-native-components/theme";

const lightPaletteColors: Palette["color"] = {
    background: "#FBF4EF",
    foreground: "#23292F",
    inset: "#e4d8d4",
    insetForeground: "#12263A",
    surface: "#ffffff",
    surfaceForeground: "#23292F",
    elevated: "#ffffff",
    elevatedForeground: "#23292F",
    primary: "#F99224",
    primaryForeground: "#fff",
    secondary: "#727072",
    secondaryForeground: "#F4EDEA",
    destructive: "#ff382e",
    destructiveForeground: "#F4EDEA",
    muted: "#f7f3f2",
    mutedForeground: "#BBB",
    border: "#d4cab455",
    tint1: "#d63333",
    tint2: "#FFDAC1",
    tint3: "#4ed633",
    tint4: "#B5EAD7",
    tint5: "#C7CEEA",
};

const darkPaletteColors: Palette["color"] = {
    background: "#000",
    foreground: "#fff",
    inset: "#141210",
    insetForeground: "#fff",
    surface: "#111517",
    surfaceForeground: "#fff",
    elevated: "#20252a",
    elevatedForeground: "#fff",
    primary: "#F69F40",
    primaryForeground: "#fff",
    secondary: "#908E90",
    secondaryForeground: "#12263A",
    destructive: "#ff382e",
    destructiveForeground: "#F4EDEA",
    muted: "#20252a",
    mutedForeground: "#737167",
    border: "#22222280",
    tint1: "#FF9AA2",
    tint2: "#FFDAC1",
    tint3: "#E2F0CB",
    tint4: "#B5EAD7",
    tint5: "#C7CEEA",
};

const scaleFont = (size: number, scale: number, appScale: number) => {
    if (appScale < 0.9) {
        return size;
    }

    return Math.round(
        (size / appScale) * (appScale > 1 ? Math.max(1, appScale * scale) : 1),
    );
};

export type AppTheme = {
    page: {
        horizontal: number;
        top: number;
        bottom: number;
    };
    header: {
        screenContentTop: number;
        actionHorizontal: number;
    };
    status: {
        success: string;
        warning: string;
        error: string;
    };
    chart: {
        accentDark: string;
        accentLight: string;
    };
};

const createAppThemeValues: AppThemeFactory<AppTheme> = () => ({
    page: {
        horizontal: 20,
        top: 16,
        bottom: 80,
    },
    header: {
        screenContentTop: Platform.OS === "web" ? 64 : 0,
        actionHorizontal: Platform.OS === "web" ? 16 : 0,
    },
    status: {
        success: "#4ed633",
        warning: "#f5c61d",
        error: "#d63333",
    },
    chart: {
        accentDark: "#F48815",
        accentLight: "#F9BA77",
    },
});

export const { AppThemeProvider, defineStyles, useStyles, useAppTheme } =
    createAppTheme<AppTheme>(createAppThemeValues);

export const createAppThemeOverrides: ThemeOverridesFactory = (palette) => ({
    menuItem: { paddingVertical: palette.spacing.small },
    swipeActionContainer: { margin: palette.spacing.tiny },
    text: { font: { title: { weight: "700" } } },
    highlightedText: { highlight: { weight: { body: "600" } } },
});

export const createAppPaletteOverrides = ({
    colorScheme,
    fontScale,
    fontFamily,
}: {
    colorScheme: "light" | "dark";
    fontScale: number;
    fontFamily: string;
}): PaletteOverrides => ({
    font: {
        family: {
            sans: fontFamily,
            mono: fontFamily,
        },
        size: {
            tiny: scaleFont(14, 0.9, fontScale),
            small: scaleFont(16, 0.88, fontScale),
            regular: scaleFont(20, 0.86, fontScale),
            large: scaleFont(24, 0.84, fontScale),
            xLarge: scaleFont(28, 0.82, fontScale),
            xxLarge: scaleFont(36, 0.8, fontScale),
        },
    },
    border: {
        width: {
            thick: 4,
            regular: 2,
            thin: 1,
        },
    },
    color: colorScheme === "dark" ? darkPaletteColors : lightPaletteColors,
});
