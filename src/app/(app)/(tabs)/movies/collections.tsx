import type { FC } from "react";
import { Alert, RefreshControl, StyleSheet } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { Link, Stack, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";

import { EmptyState, HeaderIconAction, ScreenLayout } from "@/components";
import {
    useDeleteMovieCollection,
    useMovieCollections,
} from "@/modules/movieCollection";
import { type AppStylesContext, useStyles } from "@/theme";

const Collections: FC = () => {
    const router = useRouter();
    const { data: collections, isLoading, refetch } = useMovieCollections();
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
            meta={
                <Stack.Screen
                    options={{
                        title: "Collections",
                        headerRight: () => (
                            <HeaderIconAction
                                iconSet={Octicons}
                                iconName="plus"
                                onPress={() =>
                                    router.push({
                                        pathname: "/movies/editCollection",
                                    })
                                }
                            />
                        ),
                    }}
                />
            }
            isLoading={isLoading}
            isEmpty={!collections?.length}
            empty={<EmptyState heading="No collections" />}
            loading={<EmptyState heading="Loading..." />}
        >
            <FlatList
                contentInsetAdjustmentBehavior="automatic"
                data={collections ?? []}
                keyExtractor={(collection) => collection.collectionId}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <Link
                        href={{
                            pathname: "/movies/collection",
                            params: {
                                collectionId: item.collectionId,
                            },
                        }}
                        asChild
                    >
                        <Link.Trigger>
                            <ListItem
                                heading={item.name}
                                actions={[
                                    <SwipeAction
                                        label="Delete"
                                        iconSet={Octicons}
                                        key="delete"
                                        iconName="dash"
                                        onPress={() =>
                                            handleDeleteCollection(
                                                item.collectionId,
                                            )
                                        }
                                        variant="destructive"
                                    />,
                                ]}
                            />
                        </Link.Trigger>
                        <Link.Preview />
                    </Link>
                )}
                refreshControl={
                    <RefreshControl
                        refreshing={false}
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

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        list: {
            paddingTop: spacing.small,
            paddingHorizontal: spacing.pageHorizontal,
        },
    });
