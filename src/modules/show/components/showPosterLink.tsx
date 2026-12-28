import type { FC } from "react";
import { Link, useRouter } from "expo-router";

import { Poster } from "@/components";
import type { PosterProperties } from "@/hooks";

import type { Show } from "../models";

interface ShowPosterLinkProps {
    show: Show;
    posterConfiguration: PosterProperties["configuration"];
    isOnWatchlist: boolean;
    onToggleWatchlist: (show: Show) => void;
}

export const ShowPosterLink: FC<ShowPosterLinkProps> = ({
    show,
    posterConfiguration,
    isOnWatchlist,
    onToggleWatchlist,
}) => {
    const router = useRouter();

    return (
        <Link
            href={{
                pathname: "/shows/[showId]",
                params: { showId: show.id },
            }}
            asChild
        >
            <Link.Menu title={show.name}>
                <Link.MenuAction
                    onPress={() =>
                        router.push({
                            pathname: "/shows/[showId]/watches/new",
                            params: { showId: show.id },
                        })
                    }
                    icon="plus"
                >
                    Add Watch
                </Link.MenuAction>
                <Link.MenuAction
                    onPress={() => onToggleWatchlist(show)}
                    icon={isOnWatchlist ? "eye.slash" : "eye"}
                >
                    {isOnWatchlist
                        ? "Remove from Watchlist"
                        : "Add to Watchlist"}
                </Link.MenuAction>
            </Link.Menu>
            <Link.Trigger>
                <Poster
                    heading={show.name}
                    imageUri={show.posterPath}
                    {...posterConfiguration}
                    asLink
                />
            </Link.Trigger>
            <Link.Preview />
        </Link>
    );
};
