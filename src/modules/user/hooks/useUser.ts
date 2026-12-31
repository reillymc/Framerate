import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { userQueries } from "./queries";

export const useUser = (userId: string | undefined) => {
    const { users } = useFramerateServices();

    return useQuery(userQueries.details(users, userId));
};
