import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { showQueries } from "./queries";

export const usePopularShows = () => {
    const { shows } = useFramerateServices();

    return useQuery(showQueries.popular(shows));
};
