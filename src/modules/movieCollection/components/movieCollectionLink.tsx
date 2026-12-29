import type { FC } from "react";
import { Link } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";

import type { MovieCollection } from "../models";

interface MovieCollectionLinkProps {
    collection: MovieCollection;
    onDelete: (collectionId: string) => void;
}

export const MovieCollectionLink: FC<MovieCollectionLinkProps> = ({
    collection,
    onDelete,
}) => (
    <Link
        href={{
            pathname: "/movies/collections/[collectionId]",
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
                        iconSet={Octicons}
                        key="delete"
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
