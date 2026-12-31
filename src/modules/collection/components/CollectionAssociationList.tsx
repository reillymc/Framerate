import type { FC } from "react";
import { FlatList } from "react-native";
import type { Href } from "expo-router";

import { ContentStateView, ErrorState, TagListSkeleton } from "@/components";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import { CollectionAssociationTag } from "./CollectionAssociationTag";
import { SaveToCollectionMenu } from "./SaveToCollectionMenu";

export interface CollectionAssociationListProps {
    associatedCollections:
        | Array<{ collectionId: string; name: string }>
        | undefined;
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    unassociatedCollections:
        | Array<{ collectionId: string; name: string }>
        | undefined;
    getCollectionHref: (collectionId: string) => Href;
    onRetry: () => void;
    onSaveToCollection: (collectionId: string) => void;
    onRemoveFromCollection: (collectionId: string) => void;
}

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
    const isEmpty = !(
        associatedCollections?.length || unassociatedCollections?.length
    );
    const isErrored =
        isError &&
        associatedCollections === undefined &&
        unassociatedCollections === undefined;

    return (
        <ContentStateView
            isLoading={isLoading}
            loading={<TagListSkeleton style={styles.skeleton} />}
            isErrored={isErrored}
            errored={
                <ErrorState
                    variant="inline"
                    message={getErrorSummary(error)}
                    onRetry={onRetry}
                />
            }
            isEmpty={isEmpty}
            empty={false}
        >
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.collections}
                data={associatedCollections}
                keyExtractor={(item) => item.collectionId}
                renderItem={({ item }) => (
                    <CollectionAssociationTag
                        name={item.name}
                        href={getCollectionHref(item.collectionId)}
                        onRemove={() =>
                            onRemoveFromCollection(item.collectionId)
                        }
                    />
                )}
                ListFooterComponentStyle={
                    !!associatedCollections?.length && styles.footer
                }
                ListFooterComponent={
                    unassociatedCollections?.length ? (
                        <SaveToCollectionMenu
                            collections={unassociatedCollections}
                            onSave={onSaveToCollection}
                        />
                    ) : undefined
                }
            />
        </ContentStateView>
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
    footer: {
        marginLeft: palette.spacing.small,
    },
}));
