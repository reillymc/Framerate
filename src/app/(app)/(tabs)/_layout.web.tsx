import type { FC } from "react";
import { Tabs, useSegments } from "expo-router";

import { CustomTabBar } from "@/components";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "movies",
};

const MAIN_TABS = ["movies", "shows", "browse"];

const TabLayout: FC = () => {
    const segments = useSegments();
    const lastSegment = segments.at(-1);
    const show = lastSegment ? MAIN_TABS.includes(lastSegment) : false;

    return (
        <Tabs
            screenOptions={{ headerShown: false }}
            tabBar={(props) => <CustomTabBar {...props} show={show} />}
        >
            <Tabs.Screen
                name="movies"
                options={{
                    tabBarLabel: "Movies",
                }}
            />
            <Tabs.Screen
                name="shows"
                options={{
                    tabBarLabel: "Shows",
                }}
            />
        </Tabs>
    );
};

export default TabLayout;
