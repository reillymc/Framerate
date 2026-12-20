import { type FC, useCallback, useState } from "react";
import { Platform, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Stack, useRouter } from "expo-router";
import { TextInput } from "@reillymc/react-native-components/forms";
import { Text } from "@reillymc/react-native-components/typography";

import { HeaderDoneAction, ScreenLayout } from "@/components";
import { WebPageModal } from "@/constants/layout";
import { parseHost } from "@/helpers/host";
import { useSession } from "@/modules/auth";
import { defineStyles, useStyles } from "@/theme";

const ServerScreen: FC = () => {
    const router = useRouter();

    const styles = useStyles(createStyles);

    const { host, setHost } = useSession();
    const [value, setValue] = useState(host ?? "");
    const [error, setError] = useState<string>();

    const handleSave = useCallback(() => {
        const parsed = parseHost(value);

        if (parsed.error) {
            setError(parsed.error);
            return;
        }

        setHost(parsed.value ?? "");
        router.back();
    }, [router, setHost, value]);

    const parsed = parseHost(value);
    const warning =
        parsed.isInsecure && !error
            ? "Plain HTTP hosts are not secure."
            : undefined;

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: "Custom Host Address",
                        headerRight: () => (
                            <HeaderDoneAction onDone={handleSave} />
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
                    value={value}
                    clearButtonMode="always"
                    error={error}
                    onChangeText={(nextValue) => {
                        setValue(nextValue);
                        setError(undefined);
                    }}
                    onSubmitEditing={handleSave}
                    style={styles.hostInput}
                    help={
                        warning ??
                        "Enter a custom Framerate host to login with, or leave blank for default"
                    }
                />
            </ScrollView>
        </ScreenLayout>
    );
};

export default ServerScreen;

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: appTheme.page.horizontal + palette.spacing.medium,
    },
    titleContainer: {
        marginBottom: palette.spacing.medium,
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.small,
        justifyContent: "center",
    },
    hostInput: {
        marginTop: palette.spacing.small,
    },
}));
