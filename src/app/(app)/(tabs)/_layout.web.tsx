import type { FC } from "react";
import { Tabs } from "expo-router";

import { CustomTabBar } from "@/components/customTabBar.web";

// biome-ignore lint/style/useNamingConvention: expo unstable naming
// biome-ignore lint/style/useComponentExportOnlyModules: expo convention
export const unstable_settings = {
    anchor: "movies",
};

const TabLayout: FC = () => (
    <Tabs
        backBehavior="initialRoute"
        screenOptions={{ headerShown: false }}
        tabBar={(props) => <CustomTabBar {...props} />}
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

export default TabLayout;
