const baseKey = "company";

export const CompanyMutationScope = { id: baseKey } as const;

export const CompanyKeys = {
    base: [baseKey] as const,
    mutate: [baseKey] as const,
    list: () => [baseKey, "list"] as const,
} as const;
