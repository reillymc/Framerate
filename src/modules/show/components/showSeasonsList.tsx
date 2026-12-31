import type { FC } from "react";
import { FlatList, View } from "react-native";
import { Link } from "expo-router";

import { Poster, PosterRowSkeleton } from "@/components";
import { usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import type { Show } from "../models";

interface ShowSeasonsListProps {
    isLoading: boolean;
    show: Show | undefined;
}

export const ShowSeasonsList: FC<ShowSeasonsListProps> = ({
    isLoading,
    show,
}) => {
    const styles = useStyles(createStyles);
    const seasonPoster = usePosterDimensions({
        size: "large",
        teaseSpacing: true,
    });

    if (isLoading) {
        return (
            <PosterRowSkeleton
                size="large"
                teaseSpacing
                style={styles.seasonsSkeleton}
            />
        );
    }

    if (!show?.seasons?.length) {
        return null;
    }

    return (
        <FlatList
            horizontal
            data={show.seasons}
            style={[styles.posterList, styles.seasonsList]}
            ListFooterComponent={<View style={styles.seasonListFooter} />}
            keyExtractor={({ seasonNumber }) => seasonNumber.toString()}
            showsHorizontalScrollIndicator={false}
            snapToAlignment="start"
            decelerationRate="fast"
            snapToInterval={seasonPoster.interval}
            renderItem={({ item }) => (
                <Link
                    href={{
                        pathname: "/shows/[showId]/seasons/[seasonNumber]",
                        params: {
                            showId: show.id,
                            seasonNumber: item.seasonNumber,
                        },
                    }}
                    asChild
                >
                    <Link.Trigger>
                        <Poster
                            {...seasonPoster.configuration}
                            imageUri={item.posterPath ?? show.posterPath}
                            heading={item.name ?? `Season ${item.seasonNumber}`}
                            asLink
                        />
                    </Link.Trigger>
                    <Link.Preview />
                </Link>
            )}
        />
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    posterList: {
        overflow: "visible",
    },
    seasonsList: {
        paddingTop: palette.spacing.large,
        paddingHorizontal: appTheme.page.horizontal,
    },
    seasonsSkeleton: {
        paddingTop: palette.spacing.large,
    },
    seasonListFooter: {
        width: 16,
    },
}));
