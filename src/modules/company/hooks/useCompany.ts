import { useQuery } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";

import { companyQueries } from "./queries";

export const useCompany = () => {
    const { company } = useFramerateServices();

    return useQuery(companyQueries.list(company));
};
