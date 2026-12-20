import { useCollectionsForMovie } from "./useCollectionsForMovie";
import { useMovieCollections } from "./useMovieCollections";

export const useFilteredMovieCollections = (movieId: number | undefined) => {
    const { data: collections } = useMovieCollections();
    const { data: movieCollections } = useCollectionsForMovie(movieId);

    const collectionsContainingMovie = collections?.filter((item) =>
        movieCollections?.some(
            (collectionId) => collectionId === item.collectionId,
        ),
    );

    const collectionsNotContainingMovie = collections?.filter(
        (item) =>
            !movieCollections?.some(
                (collectionId) => collectionId === item.collectionId,
            ),
    );

    return { collectionsContainingMovie, collectionsNotContainingMovie };
};
