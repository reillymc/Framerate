import type { FC } from "react";
import { Link, useRouter } from "expo-router";

import { ReviewSummaryCard } from "@/modules/review";

import type { ShowReview } from "../models";

interface ShowReviewLinkProps {
    review: ShowReview;
    starCount: number;
}

export const ShowReviewLink: FC<ShowReviewLinkProps> = ({
    review,
    starCount,
}) => {
    const router = useRouter();

    return (
        <Link
            href={{
                pathname: "/shows/[showId]",
                params: { showId: review.show.id },
            }}
            asChild
        >
            <Link.Menu title={review.show.name}>
                <Link.MenuAction
                    onPress={() =>
                        router.push({
                            pathname: "/shows/watches/[reviewId]",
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
                    mediaTitle={review.show.name}
                    mediaPosterPath={review.show.posterPath}
                    mediaDate={review.show.firstAirDate}
                    starCount={starCount}
                />
            </Link.Trigger>
            <Link.Preview />
        </Link>
    );
};
