import type { FC } from "react";
import { Button, Host, Menu, RNHostView } from "@expo/ui/swift-ui";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";

import type { SaveToCollectionMenuProps } from "./saveToCollectionMenu.types";

export const SaveToCollectionMenu: FC<SaveToCollectionMenuProps> = ({
    collections,
    onSave,
}) => (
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
            {collections.map(({ collectionId, name }) => (
                <Button
                    key={collectionId}
                    label={name}
                    systemImage="plus"
                    onPress={() => onSave(collectionId)}
                />
            ))}
        </Menu>
    </Host>
);
