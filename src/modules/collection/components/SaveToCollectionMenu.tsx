import type { FC } from "react";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";
import {
    MenuButton,
    MenuButtonItem,
} from "@reillymc/react-native-components/overlays";

import type { SaveToCollectionMenuProps } from "./saveToCollectionMenu.types";

export const SaveToCollectionMenu: FC<SaveToCollectionMenuProps> = ({
    collections,
    onSave,
}) => (
    <MenuButton
        accessibilityLabel="Save to collection"
        trigger={
            <IconAction
                iconSet={Octicons}
                iconName="book"
                label="Save to collection"
            />
        }
    >
        {collections.map(({ collectionId, name }) => (
            <MenuButtonItem
                key={collectionId}
                label={name}
                onPress={() => onSave(collectionId)}
            />
        ))}
    </MenuButton>
);
