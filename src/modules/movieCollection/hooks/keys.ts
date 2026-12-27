const baseKey = "movieCollections";

export const MovieCollectionMutationScope = { id: baseKey } as const;

export const MovieCollectionKeys = {
    base: [baseKey] as const,
    collectionBase: () => [baseKey, "collection"] as const,
    collection: (collectionId: string | undefined) =>
        [baseKey, "collection", collectionId] as const,
    byMovie: (movieId: number | undefined) =>
        [baseKey, "movie", movieId] as const,
} as const;
