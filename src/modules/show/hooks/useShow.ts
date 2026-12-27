import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { findCachedShowSummary } from "../helpers/cachedShow";
import { ShowKeys } from "./keys";

export const useShow = (id: number | undefined) => {
    const queryClient = useQueryClient();
    const { shows } = useFramerateServices();

    return useQuery({
        queryKey: ShowKeys.details(id),
        queryFn:
            id === undefined
                ? skipToken
                : ({ signal }) => shows.details({ showId: id }, { signal }),
        placeholderData: (_previousData) =>
            findCachedShowSummary(queryClient, id),
    });
};
