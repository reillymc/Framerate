import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { MetaApiUpdateClientConfigRequest } from "@/services";

import type { ClientConfig } from "../models";
import { MetaKeys, MetaMutationScope } from "./keys";

export const useSaveClientConfig = () => {
    const queryClient = useQueryClient();
    const { meta } = useFramerateServices();

    return useMutation<
        ClientConfig | null,
        unknown,
        MetaApiUpdateClientConfigRequest,
        { previousEntry?: ClientConfig }
    >({
        scope: MetaMutationScope,
        mutationFn: ({ clientConfig }) =>
            meta.updateClientConfig({ clientConfig }),
        onMutate: async ({ clientConfig }) => {
            await queryClient.cancelQueries({
                queryKey: MetaKeys.clientConfig,
            });

            const previousEntry = queryClient.getQueryData<ClientConfig>(
                MetaKeys.clientConfig,
            );

            queryClient.setQueryData<ClientConfig>(
                MetaKeys.clientConfig,
                clientConfig,
            );

            return { previousEntry };
        },
        onError: (error, _, context) => {
            console.warn(error);
            if (!context) return;

            queryClient.setQueryData<ClientConfig>(
                MetaKeys.clientConfig,
                context.previousEntry,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: MetaKeys.clientConfig,
            }),
    });
};
