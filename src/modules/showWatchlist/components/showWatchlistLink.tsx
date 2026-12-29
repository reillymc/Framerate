import type { FC } from "react";
import { Link, useRouter } from "expo-router";

import type { ShowWatchlistLinkProps } from "./showWatchlistLink.types";

export const ShowWatchlistLink: FC<ShowWatchlistLinkProps> = ({
    showId,
    title,
    isOnWatchlist,
    onToggleWatchlist,
    onPress,
    children,
}) => {
    const router = useRouter();
    const href = {
        pathname: "/shows/[showId]",
        params: { showId },
    } as const;

    return (
        <Link href={href} onPress={onPress} asChild>
            <Link.Trigger>{children}</Link.Trigger>
            <Link.Preview />
            <Link.Menu title={title}>
                <Link.MenuAction
                    onPress={() =>
                        router.push({
                            pathname: "/shows/[showId]/watches/new",
                            params: { showId },
                        })
                    }
                    icon="plus"
                >
                    Add Watch
                </Link.MenuAction>
                <Link.MenuAction
                    onPress={onToggleWatchlist}
                    icon={isOnWatchlist ? "eye.slash" : "eye"}
                >
                    {isOnWatchlist
                        ? "Remove from Watchlist"
                        : "Add to Watchlist"}
                </Link.MenuAction>
            </Link.Menu>
        </Link>
    );
};
