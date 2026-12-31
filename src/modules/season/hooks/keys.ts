const baseKey = "seasons";

export const SeasonKeys = {
    base: [baseKey] as const,
    details: (showId: number | undefined, seasonNumber: number | undefined) =>
        [baseKey, "details", showId, seasonNumber] as const,
} as const;
