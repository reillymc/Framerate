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
    ShowCollectionEntryLink,
    useDeleteShowCollectionEntry,
    useShowCollection,
} from "@/modules/showCollection";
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
    } = useShowCollection(collectionId);
    const { mutate: deleteCollectionEntry } = useDeleteShowCollectionEntry();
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
                                    "/shows/collections/[collectionId]/edit",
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
                <PageEmptyState heading="There are no shows in this collection yet..." />
            }
        >
            <FlatList
                contentInsetAdjustmentBehavior="automatic"
                data={collection?.entries ?? []}
                keyExtractor={(show) => show.showId.toString()}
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
                    <ShowCollectionEntryLink
                        collectionName={collection?.name}
                        entry={item}
                        onDelete={() =>
                            deleteCollectionEntry({
                                collectionId,
                                showId: item.showId,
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
