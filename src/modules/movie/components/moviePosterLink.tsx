import type { FC } from "react";

import { Poster } from "@/components";
import type { PosterProperties } from "@/hooks";

import type { Movie } from "../models";
import { MovieLink } from "./movieLink";

interface MoviePosterLinkProps {
    movie: Movie;
    posterConfiguration: PosterProperties["configuration"];
    isOnWatchlist: boolean;
    onToggleWatchlist: (movie: Movie) => void;
}

export const MoviePosterLink: FC<MoviePosterLinkProps> = ({
    movie,
    posterConfiguration,
    isOnWatchlist,
    onToggleWatchlist,
}) => (
    <MovieLink
        movieId={movie.id}
        title={movie.title}
        isOnWatchlist={isOnWatchlist}
        onToggleWatchlist={() => onToggleWatchlist(movie)}
    >
        <Poster
            heading={movie.title}
            imageUri={movie.posterPath}
            {...posterConfiguration}
            asLink
        />
    </MovieLink>
);
