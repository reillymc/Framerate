import type { FC } from "react";
import { View } from "react-native";

import { TextSkeleton } from "@/components";
import { Skeleton } from "@/components/skeleton";
import { defineStyles, useStyles } from "@/theme";

import { SeasonEpisodeScaffold } from "./seasonEpisodeScaffold";

const episodeSkeletonKeys = [
    "episode-skeleton-1",
    "episode-skeleton-2",
    "episode-skeleton-3",
] as const;

export const SeasonEpisodeListSkeleton: FC = () => {
    const styles = useStyles(createStyles);

    return (
        <View>
            {episodeSkeletonKeys.map((key) => (
                <SeasonEpisodeScaffold
                    key={key}
                    image={<Skeleton width="100%" height="100%" />}
                    details={
                        <>
                            <View style={styles.title}>
                                <TextSkeleton variant="caption" width="35%" />
                                <TextSkeleton variant="heading" width="85%" />
                            </View>
                            <TextSkeleton variant="body" width="45%" />
                        </>
                    }
                    overview={
                        <View style={styles.overview}>
                            <TextSkeleton variant="caption" width="92%" />
                            <TextSkeleton variant="caption" width="70%" />
                        </View>
                    }
                />
            ))}
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    title: {
        gap: palette.spacing.small,
    },
    overview: {
        gap: palette.spacing.small,
    },
}));
