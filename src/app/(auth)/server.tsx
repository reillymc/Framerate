import type { FC } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Stack, useRouter } from "expo-router";
import { TextInput } from "@reillymc/react-native-components/forms";
import { Text } from "@reillymc/react-native-components/typography";

import { HeaderDoneAction, ScreenLayout } from "@/components";
import { WebPageModal } from "@/constants/layout";
import { useSession } from "@/modules/auth";
import { type AppStylesContext, useStyles } from "@/theme";

const ServerScreen: FC = () => {
    const router = useRouter();

    const styles = useStyles(createStyles);

    const { host, setHost } = useSession();

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: "Custom Host Address",
                        headerRight: () => (
                            <HeaderDoneAction onDone={router.back} />
                        ),
                    }}
                />
            }
            options={{ web: { modal: true } }}
        >
            <ScrollView
                contentInsetAdjustmentBehavior="automatic"
                style={WebPageModal}
                contentContainerStyle={styles.container}
            >
                {Platform.OS === "web" && (
                    <View style={styles.titleContainer}>
                        <Text variant="title">Custom Host Address</Text>
                    </View>
                )}
                <TextInput
                    textContentType="URL"
                    keyboardType="url"
                    autoFocus
                    autoCapitalize="none"
                    placeholder="https://www.framerateapi.my-server.com"
                    value={host ?? ""}
                    clearButtonMode="always"
                    onChangeText={setHost}
                    onSubmitEditing={() => router.back()}
                    style={styles.hostInput}
                    help="Enter a custom Framerate host to login with, or leave blank for default"
                />
            </ScrollView>
        </ScreenLayout>
    );
};

export default ServerScreen;

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        container: {
            alignItems: "center",
            justifyContent: "center",
            marginHorizontal: spacing.pageHorizontal + spacing.medium,
        },
        titleContainer: {
            marginBottom: spacing.medium,
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.small,
            justifyContent: "center",
        },
        hostInput: {
            marginTop: spacing.small,
        },
    });
