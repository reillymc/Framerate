import type { FC } from "react";
import { Link, useRouter } from "expo-router";

import { Poster } from "@/components";
import type { PosterProperties } from "@/hooks";

import type { Movie } from "../models";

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
}) => {
    const router = useRouter();

    return (
        <Link
            href={{
                pathname: "/movies/[movieId]",
                params: { movieId: movie.id },
            }}
            asChild
        >
            <Link.Menu title={movie.title}>
                <Link.MenuAction
                    onPress={() =>
                        router.push({
                            pathname: "/movies/[movieId]/watches/new",
                            params: { movieId: movie.id },
                        })
                    }
                    icon="plus"
                >
                    Add Watch
                </Link.MenuAction>
                <Link.MenuAction
                    onPress={() => onToggleWatchlist(movie)}
                    icon={isOnWatchlist ? "eye.slash" : "eye"}
                >
                    {isOnWatchlist
                        ? "Remove from Watchlist"
                        : "Add to Watchlist"}
                </Link.MenuAction>
            </Link.Menu>
            <Link.Trigger>
                <Poster
                    heading={movie.title}
                    imageUri={movie.posterPath}
                    {...posterConfiguration}
                    asLink
                />
            </Link.Trigger>
            <Link.Preview />
        </Link>
    );
};
