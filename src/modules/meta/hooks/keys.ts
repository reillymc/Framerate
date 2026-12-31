const baseKey = "meta";

export const MetaMutationScope = { id: baseKey } as const;

export const MetaKeys = {
    base: [baseKey] as const,
    clientConfig: [baseKey, "clientConfig"] as const,
} as const;
