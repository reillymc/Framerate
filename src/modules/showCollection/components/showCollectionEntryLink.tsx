import type { FC } from "react";
import { Platform } from "react-native";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";

import { PosterCard } from "@/components";

import type { ShowEntry } from "../models";

interface ShowCollectionEntryLinkProps {
    entry: ShowEntry;
    onDelete: () => void;
}

export const ShowCollectionEntryLink: FC<ShowCollectionEntryLinkProps> = ({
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
                            pathname: "/shows/[showId]",
                            params: {
                                showId: entry.showId,
                            },
                        })
                    }
                    icon="chevron.right"
                >
                    Open show
                </Link.MenuAction>
            </Link.Menu>
        </Link>
    );
};
