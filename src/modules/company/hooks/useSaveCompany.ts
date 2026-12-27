import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import type {
    BuildSaveRequest,
    CompanyApiCreateRequest,
    CompanyApiUpdateRequest,
} from "@/services";

import type { Company } from "../models";
import { CompanyKeys, CompanyMutationScope } from "./keys";

type CompanySaveRequest = BuildSaveRequest<
    CompanyApiCreateRequest,
    CompanyApiUpdateRequest,
    never,
    "companyId",
    "saveCompany",
    "saveCompany"
>;

type Context = {
    previousCompanyList?: Company[];
};

export const useSaveCompany = () => {
    const queryClient = useQueryClient();
    const { company } = useFramerateServices();

    return useMutation<Company | null, unknown, CompanySaveRequest, Context>({
        mutationKey: CompanyKeys.mutate,
        scope: CompanyMutationScope,
        mutationFn: ({ companyId, ...params }) =>
            companyId
                ? company.update({ companyId, saveCompany: params })
                : company.create({ saveCompany: params }),
        onMutate: async ({ companyId, ...params }) => {
            if (!companyId) return {};

            await queryClient.cancelQueries({ queryKey: CompanyKeys.list() });

            const previousCompanyList = queryClient.getQueryData<Company[]>(
                CompanyKeys.list(),
            );

            queryClient.setQueryData<Company[]>(CompanyKeys.list(), (current) =>
                current?.map((existing) =>
                    existing.companyId === companyId
                        ? { ...existing, ...params }
                        : existing,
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
