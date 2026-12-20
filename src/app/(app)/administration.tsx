import { type FC, useCallback, useState } from "react";
import { Platform, ScrollView, View } from "react-native";
import { setStringAsync, setUrlAsync } from "expo-clipboard";
import { Stack, useRouter } from "expo-router";
import { Button } from "@reillymc/react-native-components/actions";
import {
    TextInput,
    ToggleInput,
} from "@reillymc/react-native-components/forms";
import { Text } from "@reillymc/react-native-components/typography";

import {
    CollapsiblePanel,
    HeaderCloseAction,
    ScreenLayout,
    StatusIndicator,
} from "@/components";
import { useFramerateServices } from "@/hooks";
import { useClientConfig, useSaveClientConfig } from "@/modules/meta";
import { defineStyles, useStyles } from "@/theme";

import app from "../../../app.json" with { type: "json" };

const Profile: FC = () => {
    const router = useRouter();
    const styles = useStyles(createStyles);
    const { administration } = useFramerateServices();
    const { data: clientConfig } = useClientConfig();
    const { mutate: updateClientConfig } = useSaveClientConfig();

    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<
        "pending" | "errored" | "success" | "loading"
    >("pending");

    const onGenerateLink = useCallback(() => {
        if (!(administration && email)) return;

        setStatus("loading");

        administration
            .generateInvite({ inviteDetails: { email } })
            .then((inviteCode) => {
                const inviteLink = `${app.expo.scheme}://register?inviteCode=${inviteCode}`;
                if (Platform.OS === "ios") {
                    setUrlAsync(inviteLink);
                } else {
                    setStringAsync(inviteLink);
                }
                setEmail("");
                setStatus("success");
            })
            .catch(() => setStatus("errored"));
    }, [administration, email]);

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: "Administration",
                        headerLeft: () => (
                            <HeaderCloseAction onClose={router.back} />
                        ),
                    }}
                />
            }
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.container}
            >
                <Text variant="title">Create Invite Link</Text>
                <View style={styles.section}>
                    <TextInput
                        disabled={status === "loading"}
                        autoCapitalize="none"
                        keyboardType="email-address"
                        label="Recipient Email"
                        textContentType="emailAddress"
                        value={email}
                        onChangeText={setEmail}
                        onFocus={() => setStatus("pending")}
                        onSubmitEditing={onGenerateLink}
                        style={styles.sectionElement}
                    />
                    <Button
                        label="Submit"
                        onPress={onGenerateLink}
                        disabled={!email || status === "loading"}
                        style={styles.submitButton}
                    />
                    <StatusIndicator
                        error={
                            status === "errored"
                                ? "An error occurred when generating the invite link"
                                : undefined
                        }
                        success={
                            status === "success"
                                ? "Invitation link copied to clipboard"
                                : undefined
                        }
                    />
                </View>
                <Text variant="title">Media Links</Text>
                <View style={styles.section}>
                    <Text variant="caption">
                        Configure external media links to display under movies,
                        shows, seasons and episodes.
                    </Text>
                    <Text variant="caption">
                        Available variable substitutions are "tmdbId", "imdbId",
                        "seasonNumber" and "episodeNumber".
                    </Text>
                    <Text variant="caption">
                        Example usage: "
                        {"https://www.site.com/movie/{{tmdbId}}"}".
                    </Text>
                    {clientConfig?.mediaExternalLinks?.map((mediaLink, idx) => (
                        <View key={mediaLink.name} style={styles.linkContainer}>
                            <ToggleInput
                                label={mediaLink.name}
                                value={mediaLink.enabled}
                                onChange={(value) => {
                                    const newLinks = [
                                        ...(clientConfig?.mediaExternalLinks ??
                                            []),
                                    ];

                                    newLinks[idx] = {
                                        ...mediaLink,
                                        enabled: value,
                                    };

                                    return updateClientConfig({
                                        clientConfig: {
                                            ...clientConfig,
                                            mediaExternalLinks: newLinks,
                                        },
                                    });
                                }}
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
                </View>
            </ScrollView>
        </ScreenLayout>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom,
    },
    section: {
        marginLeft: palette.spacing.medium,
    },
    sectionElement: {
        marginTop: palette.spacing.medium,
    },
    submitButton: {
        marginTop: palette.spacing.large,
        marginBottom: palette.spacing.large * 2,
    },
    linkContainer: {
        marginTop: palette.spacing.medium,
    },
    linkLinksContainer: {
        marginBottom: palette.spacing.large,
        marginLeft: palette.spacing.large,
    },
}));

export default Profile;
