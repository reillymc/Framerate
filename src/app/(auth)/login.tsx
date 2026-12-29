import { type FC, useEffect, useRef, useState } from "react";
import {
    Platform,
    ScrollView,
    type TextInputInstance,
    View,
} from "react-native";
import Animated, {
    LinearTransition,
    ZoomInEasyUp,
    ZoomOutEasyUp,
} from "react-native-reanimated";
import { DeviceType, deviceType } from "expo-device";
import { useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Action, Button } from "@reillymc/react-native-components/actions";
import { Status } from "@reillymc/react-native-components/feedback";
import {
    FormContainer,
    TextInput,
} from "@reillymc/react-native-components/forms";
import { Text } from "@reillymc/react-native-components/typography";

import { HostActions, Logo, ScreenLayout } from "@/components";
import { WebPageLayout } from "@/constants/layout";
import { useSession } from "@/modules/auth";
import { defineStyles, useStyles } from "@/theme";

const LoginScreen: FC = () => {
    const router = useRouter();
    const { signIn, error, host, clearError, isLoading, isUpdatingSession } =
        useSession();

    const styles = useStyles(createStyles);

    const passwordRef = useRef<TextInputInstance>(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [hideLogo, setHideLogo] = useState(false);

    const handleLogin = () => {
        if (!(email && password)) return;

        signIn({ email, password });
    };

    const handleHideLogo = () => {
        if (deviceType !== DeviceType.PHONE) return;
        setHideLogo(true);
    };

    useEffect(() => {
        if (isUpdatingSession) {
            clearError();
            return;
        }

        setPassword("");
    }, [isUpdatingSession, clearError]);

    return (
        <ScreenLayout
            tail={
                <HostActions
                    host={host}
                    onSettingsPress={() => router.push("/server")}
                />
            }
        >
            <ScrollView
                contentInsetAdjustmentBehavior="automatic"
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <FormContainer>
                    <View style={styles.titleContainer}>
                        {Platform.OS === "web" ? (
                            <Text variant="title">Log In</Text>
                        ) : (
                            !hideLogo && (
                                <Animated.View
                                    exiting={ZoomOutEasyUp.springify().mass(
                                        0.7,
                                    )}
                                    entering={ZoomInEasyUp.springify().mass(
                                        0.7,
                                    )}
                                    layout={LinearTransition}
                                    style={styles.logoContainer}
                                >
                                    <Logo withTitle />
                                </Animated.View>
                            )
                        )}
                    </View>
                    <Animated.View
                        style={styles.form}
                        layout={LinearTransition.springify().mass(0.5)}
                    >
                        {error && (
                            <Status
                                message={error}
                                tone="danger"
                                iconSet={Octicons}
                                iconName="x-circle-fill"
                            />
                        )}
                        <TextInput
                            label="Email"
                            textContentType="username"
                            autoCapitalize="none"
                            clearButtonMode="while-editing"
                            submitBehavior="submit"
                            maxLength={40}
                            disabled={isUpdatingSession}
                            value={email}
                            onChangeText={setEmail}
                            onFocus={handleHideLogo}
                            onBlur={() => setHideLogo(false)}
                            onSubmitEditing={() => passwordRef.current?.focus()}
                        />
                        <TextInput
                            ref={passwordRef}
                            label="Password"
                            textContentType="password"
                            clearButtonMode="while-editing"
                            maxLength={40}
                            secureTextEntry
                            disabled={isUpdatingSession}
                            value={password}
                            onFocus={handleHideLogo}
                            onBlur={() => setHideLogo(false)}
                            onChangeText={setPassword}
                            onSubmitEditing={handleLogin}
                        />
                        <Button
                            variant="primary"
                            label="Login"
                            onPress={handleLogin}
                            style={styles.confirmButton}
                            disabled={
                                !(email && password) ||
                                isLoading ||
                                isUpdatingSession
                            }
                        />
                        <View style={styles.signUpContainer}>
                            <Text>Don't have an account? </Text>
                            <Action
                                onPress={() => {
                                    clearError();
                                    router.push({
                                        pathname: "/register",
                                        params: { email },
                                    });
                                }}
                                label="Sign up"
                                variant="primary"
                            />
                        </View>
                    </Animated.View>
                </FormContainer>
            </ScrollView>
        </ScreenLayout>
    );
};

export default LoginScreen;

const createStyles = defineStyles(({ palette }) => ({
    container: {
        ...WebPageLayout,
        justifyContent: "flex-start",
        paddingHorizontal: palette.spacing.large,
    },
    logoContainer: {
        paddingTop: "15%",
    },
    titleContainer: {
        marginBottom: palette.spacing.medium,
        alignItems: "center",
    },
    signUpContainer: {
        flexDirection: "row",
        gap: palette.spacing.tiny,
        marginTop: palette.spacing.large,
        alignSelf: "center",
    },
    form: {
        gap: palette.spacing.medium,
    },
    confirmButton: {
        marginTop: palette.spacing.large,
    },
}));
