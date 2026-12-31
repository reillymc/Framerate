import type { Href } from "expo-router";

export interface CollectionAssociationTagProps {
    href: Href;
    name: string;
    onRemove: () => void;
}
