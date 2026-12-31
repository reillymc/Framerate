import type { ReactNode } from "react";

export interface MovieLinkProps {
    movieId: number;
    title: string;
    isOnWatchlist: boolean;
    onToggleWatchlist: () => void;
    onPress?: () => void;
    children: ReactNode;
    referrer?: string;
}
