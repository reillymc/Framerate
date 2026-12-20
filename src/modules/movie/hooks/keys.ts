const baseKey = "movies";
export const MovieKeys = {
    details: (movieId: number | undefined) => [baseKey, "details", movieId],
    popular: () => [baseKey, "popular"],
    searchBase: () => [baseKey, "search"],
    search: (query: string) => [baseKey, "search", query],
};
