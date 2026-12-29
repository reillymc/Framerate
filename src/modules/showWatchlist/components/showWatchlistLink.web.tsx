import type { FC } from "react";
import { Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import {
    ContextMenu,
    ContextMenuItem,
} from "@reillymc/react-native-components/overlays";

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
            tabIndex={0}
            style={{ width: "100%" }}
            trigger={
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
            }
        >
            <ContextMenuItem
                iconSet={Octicons}
                iconName="plus"
                label="Add Watch"
                onPress={() =>
                    router.push({
                        pathname: "/shows/[showId]/watches/new",
                        params: { showId },
                    })
                }
            />
            <ContextMenuItem
                iconSet={Octicons}
                iconName={isOnWatchlist ? "eye-closed" : "eye"}
                label={
                    isOnWatchlist ? "Remove from Watchlist" : "Add to Watchlist"
                }
                onPress={onToggleWatchlist}
            />
        </ContextMenu>
    );
};
