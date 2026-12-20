const baseKey = "shows";
export const ShowKeys = {
    details: (showId: number | undefined) => [baseKey, "details", showId],
    popular: () => [baseKey, "popular"],
    searchBase: () => [baseKey, "search"],
    search: (query: string) => [baseKey, "search", query],
};
