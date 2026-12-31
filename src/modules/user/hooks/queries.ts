import { queryOptions, skipToken } from "@tanstack/react-query";

import type { UserApiInterface } from "@/services";

import { ParseConfiguration } from "../models";
import { UserKeys } from "./keys";

export const userQueries = {
    details: (users: UserApiInterface, userId: string | undefined) =>
        queryOptions({
            queryKey: UserKeys.details(userId),
            queryFn:
                userId === undefined
                    ? skipToken
                    : ({ signal }) => users.find({ userId }, { signal }),
            select: (data) => ({
                ...data,
                configuration: ParseConfiguration(data.configuration),
            }),
        }),
};
