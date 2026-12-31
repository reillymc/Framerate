import type { ReactNode } from "react";
import type { NativeStackNavigationOptions } from "expo-router";

import type { ContentStateViewProps } from "./contentStateView";

export interface ScreenLayoutProps extends ContentStateViewProps {
    options?: NativeStackNavigationOptions;
    headerSearchValue?: string;
    tail?: ReactNode;
    isSearching?: boolean;
    search?: ReactNode;
    webModal?: boolean;
    children: ReactNode;
}
