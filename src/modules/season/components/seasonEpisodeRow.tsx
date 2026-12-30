import type { FC } from "react";
import { View } from "react-native";
import { Text } from "@reillymc/react-native-components/typography";

import { MediaLinks, TmdbImage } from "@/components";
import { MediaType } from "@/constants/mediaTypes";
import type { ClientConfig, Episode, Show } from "@/services";
import { defineStyles, useStyles } from "@/theme";

import { SeasonEpisodeScaffold } from "./seasonEpisodeScaffold";

interface SeasonEpisodeRowProps {
    clientConfig: ClientConfig | undefined;
    episode: Episode;
    seasonNumber: number;
    show: Show | undefined;
}

export const SeasonEpisodeRow: FC<SeasonEpisodeRowProps> = ({
    clientConfig,
    episode,
    seasonNumber,
    show,
}) => {
    const styles = useStyles(createStyles);
    const airDate = episode.airDate
        ? new Date(episode.airDate).toLocaleString("default", {
              year: "numeric",
              month: "long",
              day: "numeric",
          })
        : undefined;

    return (
        <SeasonEpisodeScaffold
            image={
                <TmdbImage
                    path={episode.stillPath ?? show?.backdropPath}
                    type="backdrop"
                    size="thumbnail"
                    style={styles.image}
                />
            }
            details={
                <>
                    <View>
                        {!!episode.name && (
                            <Text variant="caption">
                                {`Episode ${episode.episodeNumber}`}
                            </Text>
                        )}
                        <Text variant="heading" numberOfLines={2}>
                            {episode.name ?? `Episode ${episode.episodeNumber}`}
                        </Text>
                    </View>
                    {airDate && <Text variant="body">{airDate}</Text>}
                </>
            }
            overview={
                episode.overview ? (
                    <Text variant="caption">{episode.overview}</Text>
                ) : undefined
            }
            footer={
                <MediaLinks
                    mediaExternalLinks={clientConfig?.mediaExternalLinks}
                    mediaType={MediaType.Episode}
                    imdbId={show?.externalIds?.imdbId}
                    tmdbId={show?.id}
                    episodeNumber={episode.episodeNumber}
                    seasonNumber={seasonNumber}
                />
            }
        />
    );
};

const createStyles = defineStyles(() => ({
    image: {
        width: "100%",
        height: "100%",
    },
}));
