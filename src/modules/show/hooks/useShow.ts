import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { findCachedShowSummary } from "../helpers/cachedShow";
import { showQueries } from "./queries";

export const useShow = (id: number | undefined) => {
    const queryClient = useQueryClient();
    const { shows } = useFramerateServices();

    return useQuery({
        ...showQueries.details(shows, id),
        placeholderData: (_previousData) =>
            findCachedShowSummary(queryClient, id),
    });
};
