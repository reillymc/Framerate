const baseKey = "users";

export const UserMutationScope = { id: baseKey } as const;

export const UserKeys = {
    base: [baseKey] as const,
    mutate: [baseKey] as const,
    list: () => [baseKey, "list"] as const,
    details: (userId: string | undefined) =>
        [baseKey, "details", userId] as const,
} as const;
