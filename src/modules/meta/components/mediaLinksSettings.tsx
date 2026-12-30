import type { FC } from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";
import {
    TextInput,
    ToggleInput,
} from "@reillymc/react-native-components/forms";
import { CollapsiblePanel } from "@reillymc/react-native-components/layout";
import { Text } from "@reillymc/react-native-components/typography";

import {
    ContentStateView,
    ErrorState,
    ToggleInputSkeleton,
} from "@/components";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { ClientConfig } from "../models";

interface MediaLinksSettingsProps {
    clientConfig: ClientConfig | undefined;
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onRetry: () => void;
    onToggleLink: (index: number, enabled: boolean) => void;
    style?: StyleProp<ViewStyle>;
}

export const MediaLinksSettings: FC<MediaLinksSettingsProps> = ({
    clientConfig,
    error,
    isError,
    isLoading,
    onRetry,
    onToggleLink,
}) => {
    const styles = useStyles(createStyles);

    return (
        <View style={styles.section}>
            <Text variant="caption">
                Configure external media links to display under movies, shows,
                seasons and episodes.
            </Text>
            <Text variant="caption">
                Available variable substitutions are "tmdbId", "imdbId",
                "seasonNumber" and "episodeNumber".
            </Text>
            <Text variant="caption">
                Example usage: "{"https://www.site.com/movie/{{tmdbId}}"}"`.
            </Text>
            <ContentStateView
                isLoading={isLoading && !clientConfig}
                isErrored={isError}
                isEmpty={!clientConfig}
                loading={["media-link-1", "media-link-2", "media-link-3"].map(
                    (key) => (
                        <ToggleInputSkeleton
                            key={key}
                            label={true}
                            style={styles.linkContainer}
                        />
                    ),
                )}
                errored={
                    <ErrorState
                        variant="inline"
                        message={getErrorSummary(error)}
                        onRetry={onRetry}
                    />
                }
            >
                {clientConfig?.mediaExternalLinks?.map((mediaLink, index) => (
                    <View key={mediaLink.name} style={styles.linkContainer}>
                        <ToggleInput
                            label={mediaLink.name}
                            value={mediaLink.enabled ?? false}
                            onChange={(value) => onToggleLink(index, value)}
                        />
                        <CollapsiblePanel
                            collapsed={!mediaLink.enabled}
                            style={styles.linkLinksContainer}
                        >
                            <TextInput
                                label="Movie"
                                disabled
                                style={styles.sectionElement}
                                value={mediaLink.links.movie}
                            />
                            <TextInput
                                label="Show"
                                disabled
                                style={styles.sectionElement}
                                value={mediaLink.links.show}
                            />
                            <TextInput
                                label="Season"
                                disabled
                                style={styles.sectionElement}
                                value={mediaLink.links.season}
                            />
                            <TextInput
                                label="Episode"
                                disabled
                                style={styles.sectionElement}
                                value={mediaLink.links.episode}
                            />
                        </CollapsiblePanel>
                    </View>
                ))}
            </ContentStateView>
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    section: {
        marginLeft: palette.spacing.medium,
    },
    sectionElement: {
        marginTop: palette.spacing.medium,
    },
    linkContainer: {
        marginTop: palette.spacing.medium,
    },
    linkLinksContainer: {
        marginBottom: palette.spacing.large,
        marginLeft: palette.spacing.large,
    },
}));
