import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { DeleteResponse, UserApiDeleteRequest } from "@/services";

import { UserKeys, UserMutationScope } from "./keys";

export const useDeleteUser = () => {
    const queryClient = useQueryClient();
    const { users } = useFramerateServices();

    return useMutation<DeleteResponse | null, unknown, UserApiDeleteRequest>({
        mutationKey: UserKeys.mutate,
        scope: UserMutationScope,
        mutationFn: ({ userId }) => users._delete({ userId }),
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
