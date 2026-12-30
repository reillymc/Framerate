import type { FC } from "react";
import { View } from "react-native";
import { Text } from "@reillymc/react-native-components/typography";

import { MediaLinks, TextSkeleton } from "@/components";
import { MediaType } from "@/constants/mediaTypes";
import type { ClientConfig, Season, Show } from "@/services";
import { defineStyles, useStyles } from "@/theme";

interface SeasonDetailsProps {
    clientConfig: ClientConfig | undefined;
    isLoading: boolean;
    season: Season | undefined;
    seasonNumber: number;
    show: Show | undefined;
}

export const SeasonDetails: FC<SeasonDetailsProps> = ({
    clientConfig,
    isLoading,
    season,
    seasonNumber,
    show,
}) => {
    const styles = useStyles(createStyles);
    const airDate = season?.airDate
        ? new Date(season.airDate).toLocaleString("default", {
              year: "numeric",
              month: "long",
              day: "numeric",
          })
        : undefined;

    return (
        <View style={styles.detailContent}>
            {isLoading && !season?.overview ? (
                <View style={styles.overviewSkeleton}>
                    <TextSkeleton variant="body" width="100%" />
                    <TextSkeleton variant="body" width="96%" />
                    <TextSkeleton variant="body" width="88%" />
                    <TextSkeleton variant="body" width="60%" />
                </View>
            ) : (
                <Text variant="body">{season?.overview}</Text>
            )}
            {airDate ? (
                <Text variant="body" style={styles.topMargin}>
                    {`First Aired: ${airDate}`}
                </Text>
            ) : (
                isLoading && (
                    <View style={styles.topMargin}>
                        <TextSkeleton variant="body" width="40%" />
                    </View>
                )
            )}
            <MediaLinks
                mediaExternalLinks={clientConfig?.mediaExternalLinks}
                mediaType={MediaType.Season}
                imdbId={show?.externalIds?.imdbId}
                tmdbId={show?.id}
                seasonNumber={seasonNumber}
            />
        </View>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    detailContent: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    topMargin: {
        marginTop: palette.spacing.large,
    },
    overviewSkeleton: {
        gap: palette.spacing.small,
    },
}));
