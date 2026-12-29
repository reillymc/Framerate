import type { FC } from "react";
import { FlatList, Pressable } from "react-native";
import { Link } from "expo-router";
import { Button, Host, Menu, RNHostView } from "@expo/ui/swift-ui";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";
import { Tag } from "@reillymc/react-native-components/display";

import { ErrorState, TagListSkeleton } from "@/components";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { CollectionAssociationListProps } from "./CollectionAssociationList";

export const CollectionAssociationList: FC<CollectionAssociationListProps> = ({
    associatedCollections,
    error,
    isError,
    isLoading,
    unassociatedCollections,
    getCollectionHref,
    onRetry,
    onSaveToCollection,
    onRemoveFromCollection,
}) => {
    const styles = useStyles(createStyles);

    if (isLoading) {
        return <TagListSkeleton style={styles.skeleton} />;
    }

    if (
        isError &&
        associatedCollections === undefined &&
        unassociatedCollections === undefined
    ) {
        return (
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        );
    }

    return (
        <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.collections}
            data={associatedCollections}
            keyExtractor={(item) => item.collectionId}
            renderItem={({ item }) => (
                <Link href={getCollectionHref(item.collectionId)} asChild>
                    <Link.Menu title={item.name}>
                        <Link.MenuAction
                            title="Remove from collection"
                            icon="trash"
                            onPress={() =>
                                onRemoveFromCollection(item.collectionId)
                            }
                        />
                    </Link.Menu>
                    <Link.Trigger>
                        <Pressable>
                            <Tag label={item.name} tone="light" />
                        </Pressable>
                    </Link.Trigger>
                    <Link.Preview />
                </Link>
            )}
            ListFooterComponent={
                unassociatedCollections?.length ? (
                    <Host matchContents>
                        <Menu
                            label={
                                <RNHostView matchContents>
                                    <IconAction
                                        iconSet={Octicons}
                                        iconName="book"
                                        label="Save to collection"
                                    />
                                </RNHostView>
                            }
                        >
                            {unassociatedCollections?.map(
                                ({ collectionId, name }) => (
                                    <Button
                                        key={collectionId}
                                        label={name}
                                        systemImage="plus"
                                        onPress={() =>
                                            onSaveToCollection(collectionId)
                                        }
                                    />
                                ),
                            )}
                        </Menu>
                    </Host>
                ) : undefined
            }
        />
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    collections: {
        paddingVertical: palette.spacing.medium,
        paddingHorizontal: appTheme.page.horizontal,
        alignItems: "center",
        gap: palette.spacing.small,
    },
    skeleton: {
        paddingVertical: palette.spacing.medium,
    },
}));
