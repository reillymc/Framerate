import { useCollectionsForShow } from "./useCollectionsForShow";
import { useShowCollections } from "./useShowCollections";

export const useFilteredShowCollections = (showId: number | undefined) => {
    const {
        data: collections,
        error: collectionsError,
        isError: isCollectionsError,
        isLoading: isCollectionsLoading,
        refetch: refetchCollections,
    } = useShowCollections();
    const {
        data: showCollections,
        error: showCollectionsError,
        isError: isShowCollectionsError,
        isLoading: isShowCollectionsLoading,
        refetch: refetchShowCollections,
    } = useCollectionsForShow(showId);

    const hasCollectionData =
        collections !== undefined && showCollections !== undefined;

    const collectionsContainingShow = hasCollectionData
        ? collections.filter((item) =>
              showCollections.some(
                  (collectionId) => collectionId === item.collectionId,
              ),
          )
        : undefined;

    const collectionsNotContainingShow = hasCollectionData
        ? collections.filter(
              (item) =>
                  !showCollections.some(
                      (collectionId) => collectionId === item.collectionId,
                  ),
          )
        : undefined;

    return {
        collectionsContainingShow,
        collectionsNotContainingShow,
        error: collectionsError ?? showCollectionsError,
        isError: isCollectionsError || isShowCollectionsError,
        isLoading: isCollectionsLoading || isShowCollectionsLoading,
        onRetry: () => {
            void Promise.all([refetchCollections(), refetchShowCollections()]);
        },
    };
};
