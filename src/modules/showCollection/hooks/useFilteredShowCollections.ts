import { useCollectionsForShow } from "./useCollectionsForShow";
import { useShowCollections } from "./useShowCollections";

export const useFilteredShowCollections = (showId: number | undefined) => {
    const { data: collections } = useShowCollections();
    const { data: showCollections } = useCollectionsForShow(showId);

    const collectionsContainingShow = collections?.filter((item) =>
        showCollections?.some(
            (collectionId) => collectionId === item.collectionId,
        ),
    );

    const collectionsNotContainingShow = collections?.filter(
        (item) =>
            !showCollections?.some(
                (collectionId) => collectionId === item.collectionId,
            ),
    );

    return { collectionsContainingShow, collectionsNotContainingShow };
};
