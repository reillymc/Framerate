import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { ShowWatchlist } from "../models";
import { ShowWatchlistKeys } from "./keys";
import { showWatchlistQueries } from "./queries";

export const useShowWatchlistEntry = (showId: number | undefined) => {
    const queryClient = useQueryClient();
    const { showWatchlist } = useFramerateServices();

    return useQuery({
        ...showWatchlistQueries.details(showWatchlist, showId),
        placeholderData: (_) =>
            queryClient
                .getQueryData<ShowWatchlist>(ShowWatchlistKeys.base)
                ?.entries?.find((d) => d.showId === showId),
    });
};
