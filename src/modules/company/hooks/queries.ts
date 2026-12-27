import { queryOptions } from "@tanstack/react-query";

import type { CompanyApiInterface } from "@/services";

import { CompanyKeys } from "./keys";

export const companyQueries = {
    list: (company: CompanyApiInterface) =>
        queryOptions({
            queryKey: CompanyKeys.list(),
            queryFn: ({ signal }) => company.findAll({ signal }),
        }),
};
