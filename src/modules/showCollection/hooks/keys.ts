const baseKey = "showCollections";

export const ShowCollectionMutationScope = { id: baseKey } as const;

export const ShowCollectionKeys = {
    base: [baseKey] as const,
    collectionBase: () => [baseKey, "collection"] as const,
    collection: (collectionId: string | undefined) =>
        [baseKey, "collection", collectionId] as const,
    byShow: (showId: number | undefined) => [baseKey, "show", showId] as const,
} as const;
