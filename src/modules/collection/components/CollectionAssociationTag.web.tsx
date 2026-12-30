import type { FC } from "react";
import { Pressable } from "react-native";
import { Link } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Tag } from "@reillymc/react-native-components/display";
import {
    ContextMenu,
    ContextMenuItem,
} from "@reillymc/react-native-components/overlays";

import type { CollectionAssociationTagProps } from "./collectionAssociationTag.types";

export const CollectionAssociationTag: FC<CollectionAssociationTagProps> = ({
    href,
    name,
    onRemove,
}) => (
    <ContextMenu
        tabIndex={0}
        trigger={
            <Link href={href} asChild>
                <Pressable>
                    <Tag label={name} tone="light" />
                </Pressable>
            </Link>
        }
    >
        <ContextMenuItem
            iconSet={Octicons}
            iconName="trash"
            label="Remove from collection"
            onPress={onRemove}
        />
    </ContextMenu>
);
