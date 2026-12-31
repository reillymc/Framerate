const baseKey = "movies";

export const MovieKeys = {
    base: [baseKey] as const,
    details: (movieId: number | undefined) =>
        [baseKey, "details", movieId] as const,
    popular: () => [baseKey, "popular"] as const,
    searchBase: () => [baseKey, "search"] as const,
    search: (query: string) => [baseKey, "search", query] as const,
} as const;
