import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { CompanyKeys } from "./keys";

export const useCompany = () => {
    const { company } = useFramerateServices();

    return useQuery({
        queryKey: CompanyKeys.list(),
        queryFn: ({ signal }) => company.findAll({ signal }),
    });
};
