import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { ShowKeys } from "./keys";

export const usePopularShows = () => {
    const { shows } = useFramerateServices();

    return useQuery({
        queryKey: ShowKeys.popular(),
        queryFn: ({ signal }) => shows.popular({ signal }),
    });
};
