import type { ReactNode } from "react";

export interface MovieWatchlistLinkProps {
    movieId: number;
    title: string;
    isOnWatchlist: boolean;
    onToggleWatchlist: () => void;
    onPress?: () => void;
    children: ReactNode;
}
