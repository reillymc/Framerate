import type { FC } from "react";
import { Pressable } from "react-native";
import { Link } from "expo-router";
import { Tag } from "@reillymc/react-native-components/display";

import type { CollectionAssociationTagProps } from "./collectionAssociationTag.types";

export const CollectionAssociationTag: FC<CollectionAssociationTagProps> = ({
    href,
    name,
    onRemove,
}) => (
    <Link href={href} asChild>
        <Link.Menu title={name}>
            <Link.MenuAction icon="trash" onPress={onRemove}>
                Remove from collection
            </Link.MenuAction>
        </Link.Menu>
        <Link.Trigger>
            <Pressable>
                <Tag label={name} tone="light" />
            </Pressable>
        </Link.Trigger>
        <Link.Preview />
    </Link>
);
