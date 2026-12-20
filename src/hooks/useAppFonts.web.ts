import { useFonts } from "expo-font";

export const useAppFonts = (): boolean => {
    const [fontsLoaded] = useFonts({
        // biome-ignore lint/style/useNamingConvention: must match the theme font family name
        Dosis: require("../../assets/fonts/Dosis.ttf"),
        // biome-ignore lint/style/useNamingConvention: must match the Octicons font family name
        Octicons: require("@react-native-vector-icons/octicons/fonts/Octicons.ttf"),
    });

    return fontsLoaded;
};
