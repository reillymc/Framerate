import type { FC } from "react";
import { Link, useRouter } from "expo-router";

import { ReviewSummaryCard } from "@/modules/review";

import type { MovieReview } from "../models";

interface MovieReviewLinkProps {
    review: MovieReview;
    starCount: number;
}

export const MovieReviewLink: FC<MovieReviewLinkProps> = ({
    review,
    starCount,
}) => {
    const router = useRouter();

    return (
        <Link
            href={{
                pathname: "/movies/[movieId]",
                params: { movieId: review.movie.id },
            }}
            asChild
        >
            <Link.Menu title={review.title}>
                <Link.MenuAction
                    onPress={() =>
                        router.push({
                            pathname: "/movies/watches/[reviewId]",
                            params: { reviewId: review.reviewId },
                        })
                    }
                    icon="book"
                >
                    Open Watch
                </Link.MenuAction>
            </Link.Menu>
            <Link.Trigger>
                <ReviewSummaryCard
                    review={review}
                    mediaTitle={review.movie.title}
                    mediaPosterPath={review.movie.posterPath}
                    mediaDate={review.movie.releaseDate}
                    starCount={starCount}
                />
            </Link.Trigger>
            <Link.Preview />
        </Link>
    );
};
