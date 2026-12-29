import type { FC } from "react";
import { Link, useRouter } from "expo-router";

import type { MovieLinkProps } from "./movieLink.types";

export const MovieLink: FC<MovieLinkProps> = ({
    movieId,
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
                pathname: "/movies/[movieId]",
                params: { movieId, ...(referrer ? { referrer } : {}) },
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
                            pathname: "/movies/[movieId]/watches/new",
                            params: { movieId },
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
