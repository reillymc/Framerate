import type { FC } from "react";
import { FlatList, StyleSheet } from "react-native";
import { Button, ContextMenu, Host, RNHostView } from "@expo/ui/swift-ui";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";
import { Tag } from "@reillymc/react-native-components/display";

import { type AppStylesContext, useStyles } from "@/theme";

import type { CollectionAssociationListProps } from "./CollectionAssociationList";

export const CollectionAssociationList: FC<CollectionAssociationListProps> = ({
    associatedCollections,
    unassociatedCollections,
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
                <Host matchContents>
                    <ContextMenu>
                        <ContextMenu.Items>
                            <Button
                                label={"Remove from collection"}
                                systemImage="trash"
                                onPress={() =>
                                    onRemoveFromCollection(item.collectionId)
                                }
                            />
                        </ContextMenu.Items>
                        <ContextMenu.Trigger>
                            <RNHostView matchContents>
                                <Tag label={item.name} tone="light" />
                            </RNHostView>
                        </ContextMenu.Trigger>
                    </ContextMenu>
                </Host>
            )}
            ListFooterComponent={
                unassociatedCollections?.length ? (
                    <Host matchContents>
                        <ContextMenu>
                            <ContextMenu.Items>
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
                            </ContextMenu.Items>
                            <ContextMenu.Trigger>
                                <RNHostView matchContents>
                                    <IconAction
                                        iconSet={Octicons}
                                        iconName="book"
                                        label="Save to collection"
                                    />
                                </RNHostView>
                            </ContextMenu.Trigger>
                        </ContextMenu>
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
