import type { FC } from "react";
import { Alert, RefreshControl } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";

import {
    ErrorState,
    HeaderIconAction,
    ListItemListSkeleton,
    PageEmptyState,
    ScreenLayout,
} from "@/components";
import {
    MovieCollectionLink,
    useDeleteMovieCollection,
    useMovieCollections,
} from "@/modules/movieCollection";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const Collections: FC = () => {
    const router = useRouter();
    const {
        data: collections,
        error,
        isError,
        isLoading,
        isRefetching,
        refetch,
    } = useMovieCollections();
    const { mutate: deleteCollection } = useDeleteMovieCollection();
    const styles = useStyles(createStyles);

    const handleDeleteCollection = (collectionId: string) => {
        Alert.alert(
            "Are you sure you want to delete this collection?",
            "This will remove all of your saved items and cannot be undone",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "OK",
                    onPress: () => deleteCollection({ collectionId }),
                },
            ],
        );
    };

    return (
        <ScreenLayout
            options={{
                title: "Collections",
                headerRight: () => (
                    <HeaderIconAction
                        accessibilityLabel="New collection"
                        iconSet={Octicons}
                        iconName="plus"
                        onPress={() => router.push("/movies/collections/new")}
                    />
                ),
            }}
            isLoading={isLoading}
            loading={
                <ListItemListSkeleton contentContainerStyle={styles.list} />
            }
            isErrored={!isError}
            errored={
                <ErrorState
                    message={getErrorSummary(error)}
                    onRetry={() => void refetch()}
                />
            }
            isEmpty={!collections?.length}
            empty={<PageEmptyState heading="No collections" />}
        >
            <FlatList
                contentInsetAdjustmentBehavior="automatic"
                data={collections ?? []}
                keyExtractor={(collection) => collection.collectionId}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <MovieCollectionLink
                        collection={item}
                        onDelete={handleDeleteCollection}
                    />
                )}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefetching}
                        onRefresh={() => {
                            void refetch();
                        }}
                    />
                }
            />
        </ScreenLayout>
    );
};

export default Collections;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    list: {
        gap: palette.spacing.small,
        paddingHorizontal: appTheme.page.horizontal,
    },
}));
