import { useInfiniteQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { SeasonReviewApiFindByShowSeasonRequest } from "@/services";

import { seasonReviewQueries } from "./queries";

export const useSeasonReviews = ({
    seasonNumber,
    showId,
}: Partial<SeasonReviewApiFindByShowSeasonRequest>) => {
    const { seasonReviews } = useFramerateServices();

    return useInfiniteQuery(
        seasonReviewQueries.list(seasonReviews, { seasonNumber, showId }),
    );
};
