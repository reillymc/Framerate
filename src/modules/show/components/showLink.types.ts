import type { ReactNode } from "react";

export interface ShowLinkProps {
    showId: number;
    title: string;
    isOnWatchlist: boolean;
    onToggleWatchlist: () => void;
    onPress?: () => void;
    children: ReactNode;
    referrer?: string;
}
