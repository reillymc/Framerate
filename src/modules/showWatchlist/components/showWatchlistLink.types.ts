import type { ReactNode } from "react";

export interface ShowWatchlistLinkProps {
    showId: number;
    title: string;
    isOnWatchlist: boolean;
    onToggleWatchlist: () => void;
    onPress?: () => void;
    children: ReactNode;
}
