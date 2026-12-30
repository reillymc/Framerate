import type { FC } from "react";
import { Platform } from "react-native";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";

import { PosterCard } from "@/components";

import type { ShowEntry } from "../models";

interface ShowCollectionEntryLinkProps {
    collectionName?: string;
    entry: ShowEntry;
    onDelete: () => void;
}

export const ShowCollectionEntryLink: FC<ShowCollectionEntryLinkProps> = ({
    collectionName,
    entry,
    onDelete,
}) => {
    const router = useRouter();

    return (
        <Link
            href={{
                pathname: "/shows/[showId]",
                params: { showId: entry.showId },
            }}
            asChild
        >
            <Link.Trigger>
                <PosterCard
                    heading={entry.name}
                    imageUri={entry.posterPath}
                    subHeading={entry.status}
                    actions={
                        Platform.OS === "web"
                            ? undefined
                            : [
                                  <SwipeAction
                                      label="Remove"
                                      key="delete"
                                      iconSet={Octicons}
                                      iconName="dash"
                                      onPress={onDelete}
                                      variant="destructive"
                                  />,
                              ]
                    }
                />
            </Link.Trigger>
            <Link.Preview />
            <Link.Menu title={entry.name}>
                <Link.MenuAction
                    onPress={() =>
                        router.push({
                            pathname: "/shows/[showId]/watches/new",
                            params: {
                                showId: entry.showId,
                            },
                        })
                    }
                    icon="plus"
                >
                    Add Watch
                </Link.MenuAction>
                <Link.MenuAction onPress={onDelete} icon="trash">
                    {collectionName
                        ? `Remove from ${collectionName}`
                        : "Remove from collection"}
                </Link.MenuAction>
            </Link.Menu>
        </Link>
    );
};
