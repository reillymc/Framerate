import type { FC } from "react";
import { Platform, ScrollView } from "react-native";
import { setStringAsync, setUrlAsync } from "expo-clipboard";
import { useRouter } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";
import { useMutation } from "@tanstack/react-query";

import { HeaderCloseAction, ScreenLayout } from "@/components";
import { useFramerateServices } from "@/hooks";
import { InviteLinkForm } from "@/modules/administration";
import {
    MediaLinksSettings,
    useClientConfig,
    useSaveClientConfig,
} from "@/modules/meta";
import { defineStyles, useStyles } from "@/theme";

import app from "../../../app.json" with { type: "json" };

const Administration: FC = () => {
    const router = useRouter();
    const styles = useStyles(createStyles);
    const { administration } = useFramerateServices();
    const {
        data: clientConfig,
        error: clientConfigError,
        isError: isClientConfigError,
        isLoading: isClientConfigLoading,
        refetch: refetchClientConfig,
    } = useClientConfig();
    const { mutate: updateClientConfig } = useSaveClientConfig();
    const {
        mutate: generateInviteLink,
        reset: resetInviteLink,
        status: inviteLinkStatus,
    } = useMutation({
        mutationFn: async (email: string) => {
            const inviteCode = await administration.generateInvite({
                inviteDetails: { email },
            });
            const inviteLink = `${app.expo.scheme}://register?inviteCode=${inviteCode}`;

            if (Platform.OS === "ios") {
                await setUrlAsync(inviteLink);
            } else {
                await setStringAsync(inviteLink);
            }
        },
    });

    const toggleMediaLink = (index: number, enabled: boolean) => {
        if (!clientConfig?.mediaExternalLinks) return;

        const newLinks = [...clientConfig.mediaExternalLinks];
        const mediaLink = newLinks[index];
        if (!mediaLink) return;

        newLinks[index] = { ...mediaLink, enabled };

        updateClientConfig({
            clientConfig: {
                ...clientConfig,
                mediaExternalLinks: newLinks,
            },
        });
    };

    return (
        <ScreenLayout
            options={{
                title: "Administration",
                headerLeft: () => <HeaderCloseAction onClose={router.back} />,
            }}
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.container}
            >
                <Text variant="title">Create Invite Link</Text>
                <InviteLinkForm
                    onGenerateInviteLink={generateInviteLink}
                    onReset={resetInviteLink}
                    status={inviteLinkStatus}
                />
                <Text variant="title">Media Links</Text>
                <MediaLinksSettings
                    clientConfig={clientConfig}
                    error={clientConfigError}
                    isError={isClientConfigError}
                    isLoading={isClientConfigLoading}
                    onRetry={() => void refetchClientConfig()}
                    onToggleLink={toggleMediaLink}
                />
            </ScrollView>
        </ScreenLayout>
    );
};

const createStyles = defineStyles(({ appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom,
    },
}));

export default Administration;
