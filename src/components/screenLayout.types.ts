import type { ReactNode } from "react";
import type { NativeStackNavigationOptions } from "expo-router";

export interface ScreenLayoutProps {
    options?: NativeStackNavigationOptions;
    headerSearchValue?: string;
    tail?: ReactNode;
    isLoading?: boolean;
    isErrored?: boolean;
    isEmpty?: boolean;
    isSearching?: boolean;
    loading?: ReactNode;
    errored?: ReactNode;
    empty?: ReactNode;
    search?: ReactNode;
    webModal?: boolean;
    children: ReactNode;
}
