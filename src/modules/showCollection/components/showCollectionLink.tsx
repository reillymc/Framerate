import type { FC } from "react";
import { Link } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";

import type { ShowCollection } from "../models";

interface ShowCollectionLinkProps {
    collection: ShowCollection;
    onDelete: (collectionId: string) => void;
}

export const ShowCollectionLink: FC<ShowCollectionLinkProps> = ({
    collection,
    onDelete,
}) => (
    <Link
        href={{
            pathname: "/shows/collections/[collectionId]",
            params: { collectionId: collection.collectionId },
        }}
        asChild
    >
        <Link.Trigger>
            <ListItem
                heading={collection.name}
                actions={[
                    <SwipeAction
                        label="Delete"
                        key="delete"
                        iconSet={Octicons}
                        iconName="dash"
                        onPress={() => onDelete(collection.collectionId)}
                        variant="destructive"
                    />,
                ]}
            />
        </Link.Trigger>
        <Link.Preview />
    </Link>
);
