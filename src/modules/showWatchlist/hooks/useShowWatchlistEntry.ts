import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import type { ShowWatchlist } from "../models";
import { ShowWatchlistKeys } from "./keys";

export const useShowWatchlistEntry = (showId: number | undefined) => {
    const queryClient = useQueryClient();
    const { showWatchlist } = useFramerateServices();

    return useQuery({
        queryKey: ShowWatchlistKeys.entry(showId),
        queryFn:
            showId === undefined
                ? skipToken
                : ({ signal }) =>
                      showWatchlist.findEntry({ showId }, { signal }),
        placeholderData: (_) =>
            queryClient
                .getQueryData<ShowWatchlist>(ShowWatchlistKeys.base)
                ?.entries?.find((d) => d.showId === showId),
        retry: false,
    });
};
