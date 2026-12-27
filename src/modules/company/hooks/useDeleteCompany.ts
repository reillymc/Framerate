import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type { CompanyApiDeleteRequest, DeleteResponse } from "@/services";

import type { Company } from "../models";
import { CompanyKeys, CompanyMutationScope } from "./keys";

type Context = {
    previousCompanyList?: Company[];
};

export const useDeleteCompany = () => {
    const queryClient = useQueryClient();
    const { company } = useFramerateServices();

    return useMutation<
        DeleteResponse | null,
        unknown,
        CompanyApiDeleteRequest,
        Context
    >({
        mutationKey: CompanyKeys.mutate,
        scope: CompanyMutationScope,
        mutationFn: (params) => company._delete(params),
        onMutate: async (params) => {
            await queryClient.cancelQueries({ queryKey: CompanyKeys.list() });

            const previousCompanyList = queryClient.getQueryData<Company[]>(
                CompanyKeys.list(),
            );

            queryClient.setQueryData<Company[]>(CompanyKeys.list(), (current) =>
                current?.filter(
                    ({ companyId }) => companyId !== params.companyId,
                ),
            );

            return { previousCompanyList };
        },
        onError: (error, _, context) => {
            console.warn(error);

            if (!context?.previousCompanyList) return;

            queryClient.setQueryData<Company[]>(
                CompanyKeys.list(),
                context.previousCompanyList,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: CompanyKeys.list(),
            }),
    });
};
