import type { FC } from "react";
import { Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import { ContextMenu } from "@reillymc/react-native-components/overlays";

import type { ShowWatchlistLinkProps } from "./showWatchlistLink.types";

export const ShowWatchlistLink: FC<ShowWatchlistLinkProps> = ({
    showId,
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
                        pathname: "/shows/[showId]/watches/new",
                        params: { showId },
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
                    pathname: "/shows/[showId]",
                    params: { showId },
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
