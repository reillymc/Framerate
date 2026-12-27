import { queryOptions, skipToken } from "@tanstack/react-query";

import type { ShowCollectionApiInterface } from "@/services";

import { ShowCollectionKeys } from "./keys";

export const showCollectionQueries = {
    list: (showCollections: ShowCollectionApiInterface) =>
        queryOptions({
            queryKey: ShowCollectionKeys.base,
            queryFn: ({ signal }) => showCollections.findAll({ signal }),
        }),
    details: (
        showCollections: ShowCollectionApiInterface,
        collectionId: string | undefined,
    ) =>
        queryOptions({
            queryKey: ShowCollectionKeys.collection(collectionId),
            queryFn:
                collectionId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          showCollections.find({ collectionId }, { signal }),
        }),
    byShow: (
        showCollections: ShowCollectionApiInterface,
        showId: number | undefined,
    ) =>
        queryOptions({
            queryKey: ShowCollectionKeys.byShow(showId),
            queryFn:
                showId === undefined
                    ? skipToken
                    : ({ signal }) =>
                          showCollections.findByShow({ showId }, { signal }),
        }),
};
