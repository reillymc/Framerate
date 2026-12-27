const baseKey = "shows";

export const ShowKeys = {
    base: [baseKey] as const,
    details: (showId: number | undefined) =>
        [baseKey, "details", showId] as const,
    popular: () => [baseKey, "popular"] as const,
    searchBase: () => [baseKey, "search"] as const,
    search: (query: string) => [baseKey, "search", query] as const,
} as const;
