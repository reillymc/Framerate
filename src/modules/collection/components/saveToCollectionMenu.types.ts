export interface SaveToCollectionMenuProps {
    collections: Array<{ collectionId: string; name: string }>;
    onSave: (collectionId: string) => void;
}
