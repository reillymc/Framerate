import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { UserApiUpdateRequest } from "@/services";

import type { User } from "../models";
import { UserKeys, UserMutationScope } from "./keys";

type UserUpdateRequest = Pick<UserApiUpdateRequest, "userId"> &
    UserApiUpdateRequest["updatedUser"];

export const useSaveUser = () => {
    const queryClient = useQueryClient();
    const { users } = useFramerateServices();

    return useMutation<
        User | null,
        unknown,
        UserUpdateRequest,
        { previousUserDetails?: User }
    >({
        mutationKey: UserKeys.mutate,
        scope: UserMutationScope,
        mutationFn: ({ userId, ...updatedUser }) =>
            users.update({ userId, updatedUser }),
        onMutate: async (params) => {
            const queryKey = UserKeys.details(params.userId);

            await queryClient.cancelQueries({ queryKey });

            const previousUserDetails =
                queryClient.getQueryData<User>(queryKey);

            queryClient.setQueryData<User>(queryKey, (current) =>
                current ? { ...current, ...params } : current,
            );

            return { previousUserDetails };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!context?.previousUserDetails) return;

            queryClient.setQueryData<User>(
                UserKeys.details(params.userId),
                context.previousUserDetails,
            );
        },
        onSettled: (_data, _error, params) =>
            Promise.all([
                queryClient.invalidateQueries({
                    queryKey: UserKeys.details(params.userId),
                }),
                queryClient.invalidateQueries({
                    queryKey: UserKeys.list(),
                }),
            ]),
    });
};
