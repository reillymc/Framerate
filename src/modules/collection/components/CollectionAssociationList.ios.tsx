import type { FC } from "react";
import { FlatList, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { Button, Host, Menu, RNHostView } from "@expo/ui/swift-ui";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";
import { Tag } from "@reillymc/react-native-components/display";

import { type AppStylesContext, useStyles } from "@/theme";

import type { CollectionAssociationListProps } from "./CollectionAssociationList";

export const CollectionAssociationList: FC<CollectionAssociationListProps> = ({
    associatedCollections,
    unassociatedCollections,
    getCollectionHref,
    onSaveToCollection,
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

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        collections: {
            paddingVertical: spacing.medium,
            paddingHorizontal: spacing.pageHorizontal,
            alignItems: "center",
            gap: spacing.small,
        },
    });
