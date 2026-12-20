import { type ColorValue, Platform } from "react-native";
import {
    type AppThemeFactory,
    createAppTheme,
    type Palette,
    type PaletteOverrides,
    type Systems,
    type Theme,
    type ThemeOverridesFactory,
} from "@reillymc/react-native-components/theme";

export type LegacyColorTokens = {
    primary: string;
    primaryDark: string;
    primaryLight: string;
    secondary: string;
    secondaryHighlight: string;
    secondaryDisabled: string;
    tertiary: string;
    destructive: string;
    destructiveHighlight: string;
    light: string;
    white: string;
    black: string;
    red: string;
    orange: string;
    green: string;
    blue: string;
    purple: string;
    textPrimary: string;
    textSecondary: string;
    textHighlight: string;
    textInverted: string;
    textDisabled: string;
    textOnPrimary: string;
    textOnSecondary: string;
    textOnDestructive: string;
    background: string;
    backgroundHighlight: string;
    foreground: string;
    foregroundHighlight: string;
    backgroundOverlay: string;
    shadow: string;
    border: string;
    inputBackground: string;
    inputBackgroundDisabled: string;
    inputText: string;
    pressOverlay: string;
    alert: string;
    error: string;
    success: string;
    warning: string;
};

const defaultLegacyColors: LegacyColorTokens = {
    primary: "#FF4242",
    primaryDark: "#ff8585",
    primaryLight: "#ffbdbd",
    secondary: "#12263A",
    secondaryHighlight: "#718191",
    secondaryDisabled: "#B5EAD7",
    tertiary: "#06bcc1",
    destructive: "#ff382e",
    destructiveHighlight: "#ff9e96",
    light: "#F4EDEA",
    white: "#ffffff",
    black: "#000000",
    red: "#FF9AA2",
    orange: "#FFDAC1",
    green: "#E2F0CB",
    blue: "#B5EAD7",
    purple: "#C7CEEA",
    textPrimary: "#12263A",
    textSecondary: "#22476D",
    textHighlight: "#30669c",
    textInverted: "#F4EDEA",
    textDisabled: "#B5EAD7",
    textOnPrimary: "#F4EDEA",
    textOnSecondary: "#F4EDEA",
    textOnDestructive: "#F4EDEA",
    background: "#F4EDEA",
    backgroundHighlight: "#f7f3f2",
    foreground: "#ffffff",
    foregroundHighlight: "#B5EAD7",
    backgroundOverlay: "#000",
    shadow: "#555",
    border: "#E2E8F0",
    inputBackground: "#e4d8d4",
    inputBackgroundDisabled: "#f0e9e2ff",
    inputText: "#12263A",
    pressOverlay: "rgba(0, 0, 0, 0.1)",
    alert: "#d63333",
    error: "#d63333",
    success: "#4ed633",
    warning: "#f5c61d",
};

export const lightLegacyColors: LegacyColorTokens = {
    ...defaultLegacyColors,
    primary: "#F99224",
    primaryDark: "#F48815",
    primaryLight: "#F9BA77",
    textOnSecondary: "#F4EDEA",
    textOnPrimary: "#fff",
    border: "#d4cab455",
    shadow: "#000",
    textSecondary: "#BBB",
    inputBackgroundDisabled: "#00000008",
    red: "#d63333",
    green: "#4ed633",
    textHighlight: "#613505",
    background: "#FBF4EF",
    textPrimary: "#23292F",
    secondary: "#727072",
};

export const darkLegacyColors: LegacyColorTokens = {
    ...defaultLegacyColors,
    textPrimary: "#fff",
    textSecondary: "#737167",
    background: "#000",
    backgroundHighlight: "#20252a",
    foreground: "#111517",
    backgroundOverlay: "#242424",
    border: "#22222280",
    inputBackground: "#141210",
    inputBackgroundDisabled: "#FFFFFF0C",
    inputText: "#fff",
    shadow: "#000",
    secondary: "#908E90",
    secondaryHighlight: "#c1b1a1",
    textOnSecondary: "#12263A",
    textOnPrimary: "#fff",
    primary: "#F69F40",
    primaryDark: "#F48815",
    primaryLight: "#F9BA76",
};

const lightPaletteColors: Palette["color"] = {
    background: lightLegacyColors.background,
    foreground: lightLegacyColors.textPrimary,
    inset: lightLegacyColors.inputBackground,
    insetForeground: lightLegacyColors.inputText,
    surface: lightLegacyColors.foreground,
    surfaceForeground: lightLegacyColors.textPrimary,
    elevated: lightLegacyColors.foreground,
    elevatedForeground: lightLegacyColors.textPrimary,
    primary: lightLegacyColors.primary,
    primaryForeground: lightLegacyColors.textOnPrimary,
    secondary: lightLegacyColors.secondary,
    secondaryForeground: lightLegacyColors.textOnSecondary,
    destructive: lightLegacyColors.destructive,
    destructiveForeground: lightLegacyColors.textOnDestructive,
    muted: lightLegacyColors.backgroundHighlight,
    mutedForeground: lightLegacyColors.textSecondary,
    border: lightLegacyColors.border,
    tint1: lightLegacyColors.red,
    tint2: lightLegacyColors.orange,
    tint3: lightLegacyColors.green,
    tint4: lightLegacyColors.blue,
    tint5: lightLegacyColors.purple,
};

const darkPaletteColors: Palette["color"] = {
    background: darkLegacyColors.background,
    foreground: darkLegacyColors.textPrimary,
    inset: darkLegacyColors.inputBackground,
    insetForeground: darkLegacyColors.inputText,
    surface: darkLegacyColors.foreground,
    surfaceForeground: darkLegacyColors.textPrimary,
    elevated: darkLegacyColors.backgroundHighlight,
    elevatedForeground: darkLegacyColors.textPrimary,
    primary: darkLegacyColors.primary,
    primaryForeground: darkLegacyColors.textOnPrimary,
    secondary: darkLegacyColors.secondary,
    secondaryForeground: darkLegacyColors.textOnSecondary,
    destructive: darkLegacyColors.destructive,
    destructiveForeground: darkLegacyColors.textOnDestructive,
    muted: darkLegacyColors.backgroundHighlight,
    mutedForeground: darkLegacyColors.textSecondary,
    border: darkLegacyColors.border,
    tint1: darkLegacyColors.red,
    tint2: darkLegacyColors.orange,
    tint3: darkLegacyColors.green,
    tint4: darkLegacyColors.blue,
    tint5: darkLegacyColors.purple,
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
    font: Palette["font"];
    color: LegacyColorTokens;
    spacing: {
        screenContentTop: number;
        pageHorizontal: number;
        pageBottom: number;
        pageTop: number;
        navigationActionHorizontal: number;
        large: number;
        medium: number;
        small: number;
        tiny: number;
    };
    border: Palette["border"];
    legacyStyles: {
        inputBase: {
            container: {
                padding: number;
                height: { regular: number; compact: number };
            };
            text: { color: { enabled: ColorValue } };
        };
        listItem: { spacingMargin: number };
        text: { font: { display: { size: number } } };
        toggleInput: {
            label: { gap: number };
            indicator: { size: { regular: number; compact: number } };
        };
    };
};

export type AppStylesContext = {
    palette: Palette;
    theme: Theme;
    systems: Systems;
    appTheme: AppTheme;
};

type PaletteWithLegacy = Palette & {
    legacyColors?: LegacyColorTokens;
};

const createAppThemeValues: AppThemeFactory<AppTheme> = ({ palette }) => {
    const legacyColors =
        (palette as PaletteWithLegacy).legacyColors ??
        (palette.color.background === darkPaletteColors.background
            ? darkLegacyColors
            : lightLegacyColors);

    return {
        font: palette.font,
        color: legacyColors,
        spacing: {
            screenContentTop: Platform.OS === "web" ? 64 : 0,
            pageHorizontal: 20,
            pageBottom: 80,
            pageTop: 16,
            navigationActionHorizontal: Platform.OS === "web" ? 16 : 0,
            large: palette.spacing.large,
            medium: palette.spacing.medium,
            small: palette.spacing.small,
            tiny: palette.spacing.tiny,
        },
        border: palette.border,
        legacyStyles: {
            inputBase: {
                container: {
                    padding: palette.spacing.small,
                    height: { regular: 48, compact: 36 },
                },
                text: { color: { enabled: palette.color.foreground } },
            },
            listItem: { spacingMargin: 12 },
            text: { font: { display: { size: palette.font.size.xxLarge } } },
            toggleInput: {
                label: { gap: palette.spacing.small },
                indicator: {
                    size: {
                        regular: palette.font.size.xLarge,
                        compact: palette.font.size.large,
                    },
                },
            },
        },
    };
};

export const { AppThemeProvider, useStyles, useAppTheme } =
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
}): PaletteOverrides =>
    ({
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
        spacing: {
            large: 24,
            medium: 16,
            small: 8,
            tiny: 4,
        },
        border: {
            radius: {
                tight: 4,
                regular: 8,
                loose: 16,
            },
            width: {
                thick: 4,
                regular: 2,
                thin: 1,
            },
        },
        color: colorScheme === "dark" ? darkPaletteColors : lightPaletteColors,
        legacyColors:
            colorScheme === "dark" ? darkLegacyColors : lightLegacyColors,
    }) as PaletteOverrides;
