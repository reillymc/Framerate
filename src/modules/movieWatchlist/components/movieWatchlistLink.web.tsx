import type { FC } from "react";
import { Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import { ContextMenu } from "@reillymc/react-native-components/overlays";

import type { MovieWatchlistLinkProps } from "./movieWatchlistLink.types";

export const MovieWatchlistLink: FC<MovieWatchlistLinkProps> = ({
    movieId,
    isOnWatchlist,
    onToggleWatchlist,
    onPress,
    children,
}) => {
    const router = useRouter();

    return (
        <ContextMenu
            actions={[
                { key: "addWatch", label: "Add Watch" },
                {
                    key: "toggleWatchlist",
                    label: isOnWatchlist
                        ? "Remove from Watchlist"
                        : "Add to Watchlist",
                },
            ]}
            onActionPress={(action) => {
                if (action.key === "addWatch") {
                    router.push({
                        pathname: "/movies/[movieId]/watches/new",
                        params: { movieId },
                    });
                    return;
                }

                onToggleWatchlist();
            }}
            tabIndex={0}
            style={{ width: "100%" }}
        >
            <Link
                href={{
                    pathname: "/movies/[movieId]",
                    params: { movieId },
                }}
                asChild
            >
                <Pressable style={{ width: "100%" }} onPress={onPress}>
                    {children}
                </Pressable>
            </Link>
        </ContextMenu>
    );
};
