import { skipToken, useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { ParseConfiguration } from "../models";
import { UserKeys } from "./keys";

export const useUser = (userId: string | undefined) => {
    const { users } = useFramerateServices();

    return useQuery({
        queryKey: UserKeys.details(userId),
        queryFn: userId
            ? ({ signal }) => users.find({ userId }, { signal })
            : skipToken,
        select: (data) => ({
            ...data,
            configuration: ParseConfiguration(data.configuration),
        }),
    });
};
