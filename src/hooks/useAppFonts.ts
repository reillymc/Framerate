/**
 * Native builds statically embed Dosis and Octicons through the expo-font and
 * react-native-vector-icons config plugins, so no runtime font loading is
 * required on iOS or Android.
 */
export const useAppFonts = (): boolean => true;
