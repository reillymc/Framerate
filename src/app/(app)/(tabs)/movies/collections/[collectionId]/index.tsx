import type { FC } from "react";
import { FlatList, RefreshControl } from "react-native-gesture-handler";
import { useLocalSearchParams, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";

import {
    ErrorState,
    HeaderIconAction,
    PageEmptyState,
    PageSkeletonContainer,
    PosterCardListSkeleton,
    ScreenLayout,
} from "@/components";
import {
    MovieCollectionEntryLink,
    useDeleteMovieCollectionEntry,
    useMovieCollection,
} from "@/modules/movieCollection";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const Collection: FC = () => {
    const { collectionId } = useLocalSearchParams<{ collectionId: string }>();
    const styles = useStyles(createStyles);

    const router = useRouter();
    const {
        data: collection,
        error,
        isError,
        isFetching,
        isLoading,
        isPlaceholderData,
        isRefetching,
        refetch,
    } = useMovieCollection(collectionId);
    const { mutate: deleteCollectionEntry } = useDeleteMovieCollectionEntry();
    const isCollectionLoading =
        isLoading || (isPlaceholderData && isFetching && !collection?.entries);

    return (
        <ScreenLayout
            options={{
                title: collection?.name ?? "Loading...",
                headerRight: () => (
                    <HeaderIconAction
                        accessibilityLabel="Edit collection"
                        iconSet={Octicons}
                        iconName="pencil"
                        onPress={() =>
                            router.push({
                                pathname:
                                    "/movies/collections/[collectionId]/edit",
                                params: {
                                    collectionId,
                                },
                            })
                        }
                    />
                ),
            }}
            isLoading={isCollectionLoading}
            loading={
                <PageSkeletonContainer>
                    <PosterCardListSkeleton />
                </PageSkeletonContainer>
            }
            isErrored={isError}
            errored={
                <ErrorState
                    message={getErrorSummary(error)}
                    onRetry={() => void refetch()}
                />
            }
            isEmpty={!collection?.entries?.length}
            empty={
                <PageEmptyState heading="There are no movies in this collection yet..." />
            }
        >
            <FlatList
                contentInsetAdjustmentBehavior="automatic"
                data={collection?.entries ?? []}
                keyExtractor={(movie) => movie.movieId.toString()}
                style={styles.list}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefetching}
                        onRefresh={() => {
                            void refetch();
                        }}
                    />
                }
                renderItem={({ item }) => (
                    <MovieCollectionEntryLink
                        collectionName={collection?.name}
                        entry={item}
                        onDelete={() =>
                            deleteCollectionEntry({
                                collectionId,
                                movieId: item.movieId,
                            })
                        }
                    />
                )}
            />
        </ScreenLayout>
    );
};

export default Collection;

const createStyles = defineStyles(({ palette }) => ({
    list: {
        backgroundColor: palette.color.background,
    },
}));
