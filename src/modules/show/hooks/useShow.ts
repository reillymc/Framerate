import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { findCachedShowSummary } from "../helpers/cachedShow";
import { ShowKeys } from "./keys";

export const useShow = (id: number | undefined) => {
    const queryClient = useQueryClient();
    const { shows } = useFramerateServices();

    return useQuery({
        queryKey: ShowKeys.details(id),
        enabled: !!shows && !!id,
        // biome-ignore lint/style/noNonNullAssertion: userId is guaranteed to be defined by the enabled flag
        queryFn: ({ signal }) => shows!.details({ showId: id! }, { signal }),
        placeholderData: (_previousData) =>
            findCachedShowSummary(queryClient, id),
    });
};
