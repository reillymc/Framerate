const baseKey = "movieWatchlist";

export const MovieWatchlistMutationScope = { id: baseKey } as const;

export const MovieWatchlistKeys = {
    base: [baseKey] as const,
    entry: (movieId: number | undefined) => [baseKey, movieId] as const,
} as const;
