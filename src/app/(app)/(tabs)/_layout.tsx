import type { FC } from "react";
import { usePalette } from "@reillymc/react-native-components/theme";
import { NativeTabs } from "expo-router/native-tabs";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "movies",
};

const TabLayout: FC = () => {
    const palette = usePalette();

    return (
        <NativeTabs iconColor={palette.color.primary}>
            <NativeTabs.Trigger name="movies">
                <NativeTabs.Trigger.Icon sf="film" md="movie" />
                <NativeTabs.Trigger.Label>Movies</NativeTabs.Trigger.Label>
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="shows">
                <NativeTabs.Trigger.Icon sf="play.tv" md="live_tv" />
                <NativeTabs.Trigger.Label>Shows</NativeTabs.Trigger.Label>
            </NativeTabs.Trigger>
        </NativeTabs>
    );
};

export default TabLayout;
