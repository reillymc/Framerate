import type { FC } from "react";
import { FlatList } from "react-native";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { Poster, type PosterProps, PosterRowSkeleton } from "@/components";
import { usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

type CastListItem = Pick<PosterProps, "heading" | "imageUri" | "subHeading"> & {
    id: number;
};

interface CastListProps {
    cast: CastListItem[] | undefined;
    isLoading?: boolean;
}

export const CastList: FC<CastListProps> = ({ cast, isLoading = false }) => {
    const styles = useStyles(createStyles);
    const poster = usePosterDimensions({
        size: "small",
        teaseSpacing: true,
    });

    if (isLoading && !cast?.length) {
        return (
            <PosterRowSkeleton
                size="small"
                subHeading
                teaseSpacing
                count={5}
                style={styles.skeleton}
            />
        );
    }

    if (!cast?.length) {
        return <EmptyState heading="No cast list available" />;
    }

    return (
        <FlatList
            horizontal
            data={cast}
            style={styles.posterList}
            contentContainerStyle={styles.castList}
            snapToAlignment="start"
            decelerationRate="fast"
            snapToInterval={poster.interval}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <Poster
                    imageUri={item.imageUri}
                    heading={item.heading}
                    subHeading={item.subHeading}
                    {...poster.configuration}
                />
            )}
        />
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    posterList: {
        overflow: "visible",
    },
    castList: {
        marginTop: palette.spacing.medium,
        paddingHorizontal: appTheme.page.horizontal,
    },
    skeleton: {
        marginTop: palette.spacing.medium,
    },
}));
