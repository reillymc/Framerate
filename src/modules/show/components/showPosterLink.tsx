import type { FC } from "react";

import { Poster } from "@/components";
import type { PosterProperties } from "@/hooks";

import type { Show } from "../models";
import { ShowLink } from "./showLink";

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
}) => (
    <ShowLink
        showId={show.id}
        title={show.name}
        isOnWatchlist={isOnWatchlist}
        onToggleWatchlist={() => onToggleWatchlist(show)}
    >
        <Poster
            heading={show.name}
            imageUri={show.posterPath}
            {...posterConfiguration}
            asLink
        />
    </ShowLink>
);
