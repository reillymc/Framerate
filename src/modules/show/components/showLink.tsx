import type { FC } from "react";
import { Link, useRouter } from "expo-router";

import type { ShowLinkProps } from "./showLink.types";

export const ShowLink: FC<ShowLinkProps> = ({
    showId,
    title,
    isOnWatchlist,
    onToggleWatchlist,
    onPress,
    children,
    referrer,
}) => {
    const router = useRouter();

    return (
        <Link
            href={{
                pathname: "/shows/[showId]",
                params: { showId, ...(referrer ? { referrer } : {}) },
            }}
            onPress={onPress}
            asChild
        >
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
