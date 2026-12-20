import type { FC } from "react";
import { FlatList, Pressable, StyleSheet } from "react-native";
import { type Href, Link } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";
import { Tag } from "@reillymc/react-native-components/display";

import { type AppStylesContext, useStyles } from "@/theme";

export interface CollectionAssociationListProps {
    associatedCollections:
        | Array<{ collectionId: string; name: string }>
        | undefined;
    unassociatedCollections:
        | Array<{ collectionId: string; name: string }>
        | undefined;
    getCollectionHref: (collectionId: string) => Href;
    onSaveToCollection: (collectionId: string) => void;
    onRemoveFromCollection: (collectionId: string) => void;
}

export const CollectionAssociationList: FC<CollectionAssociationListProps> = ({
    associatedCollections,
    unassociatedCollections,
    getCollectionHref,
    onRemoveFromCollection,
}) => {
    const styles = useStyles(createStyles);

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
                    <IconAction
                        iconSet={Octicons}
                        iconName="book"
                        label="Save to collection"
                    />
                ) : undefined
            }
        />
    );
};

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        collections: {
            paddingVertical: spacing.medium,
            paddingHorizontal: spacing.pageHorizontal,
            alignItems: "center",
            gap: spacing.small,
        },
    });
