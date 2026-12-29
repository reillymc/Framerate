import type { FC } from "react";
import { Platform } from "react-native";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";

import { PosterCard } from "@/components";
import { displayFullNumeric } from "@/helpers/dateHelper";

import type { MovieEntry } from "../models";

interface MovieCollectionEntryLinkProps {
    collectionName?: string;
    entry: MovieEntry;
    onDelete: () => void;
}

export const MovieCollectionEntryLink: FC<MovieCollectionEntryLinkProps> = ({
    collectionName,
    entry,
    onDelete,
}) => {
    const router = useRouter();

    return (
        <Link
            href={{
                pathname: "/movies/[movieId]",
                params: { movieId: entry.movieId },
            }}
            asChild
        >
            <Link.Trigger>
                <PosterCard
                    heading={entry.title}
                    imageUri={entry.posterPath}
                    subHeading={displayFullNumeric(entry.releaseDate)}
                    actions={
                        Platform.OS === "web"
                            ? undefined
                            : [
                                  <SwipeAction
                                      label="Remove"
                                      iconSet={Octicons}
                                      key="delete"
                                      iconName="dash"
                                      onPress={onDelete}
                                      variant="destructive"
                                  />,
                              ]
                    }
                />
            </Link.Trigger>
            <Link.Preview />
            <Link.Menu title={entry.title}>
                <Link.MenuAction
                    onPress={() =>
                        router.push({
                            pathname: "/movies/[movieId]/watches/new",
                            params: {
                                movieId: entry.movieId,
                            },
                        })
                    }
                    icon="plus"
                >
                    Add Watch
                </Link.MenuAction>
                <Link.MenuAction onPress={onDelete} icon="trash">
                    {`Remove from ${collectionName}`}
                </Link.MenuAction>
            </Link.Menu>
        </Link>
    );
};
