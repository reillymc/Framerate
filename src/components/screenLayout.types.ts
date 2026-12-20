import type { ReactNode } from "react";

export interface ScreenLayoutProps {
    meta?: ReactNode;
    tail?: ReactNode;
    isLoading?: boolean;
    isErrored?: boolean;
    isEmpty?: boolean;
    isSearching?: boolean;
    loading?: ReactNode;
    errored?: ReactNode;
    empty?: ReactNode;
    search?: ReactNode;
    options?: { web: { modal: boolean } };
    children: ReactNode;
}
