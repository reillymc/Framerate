import { useCollectionsForMovie } from "./useCollectionsForMovie";
import { useMovieCollections } from "./useMovieCollections";

export const useFilteredMovieCollections = (movieId: number | undefined) => {
    const {
        data: collections,
        error: collectionsError,
        isError: isCollectionsError,
        isLoading: isCollectionsLoading,
        refetch: refetchCollections,
    } = useMovieCollections();
    const {
        data: movieCollections,
        error: movieCollectionsError,
        isError: isMovieCollectionsError,
        isLoading: isMovieCollectionsLoading,
        refetch: refetchMovieCollections,
    } = useCollectionsForMovie(movieId);

    const hasCollectionData =
        collections !== undefined && movieCollections !== undefined;

    const collectionsContainingMovie = hasCollectionData
        ? collections.filter((item) =>
              movieCollections.some(
                  (collectionId) => collectionId === item.collectionId,
              ),
          )
        : undefined;

    const collectionsNotContainingMovie = hasCollectionData
        ? collections.filter(
              (item) =>
                  !movieCollections.some(
                      (collectionId) => collectionId === item.collectionId,
                  ),
          )
        : undefined;

    return {
        collectionsContainingMovie,
        collectionsNotContainingMovie,
        error: collectionsError ?? movieCollectionsError,
        isError: isCollectionsError || isMovieCollectionsError,
        isLoading: isCollectionsLoading || isMovieCollectionsLoading,
        onRetry: () => {
            void Promise.all([refetchCollections(), refetchMovieCollections()]);
        },
    };
};
