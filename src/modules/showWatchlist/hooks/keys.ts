const baseKey = "showWatchlist";

export const ShowWatchlistMutationScope = { id: baseKey } as const;

export const ShowWatchlistKeys = {
    base: [baseKey] as const,
    entry: (showId: number | undefined) => [baseKey, showId] as const,
} as const;
