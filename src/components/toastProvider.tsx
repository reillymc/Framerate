import {
    type FC,
    type PropsWithChildren,
    useEffect,
    useSyncExternalStore,
} from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Action } from "@reillymc/react-native-components/actions";
import { Toast } from "@reillymc/react-native-components/feedback";
import { Text } from "@reillymc/react-native-components/typography";

import {
    dismissToast,
    getToastSnapshot,
    subscribeToToast,
} from "@/services/toastStore";

export const ToastProvider: FC<PropsWithChildren> = ({ children }) => {
    const toast = useSyncExternalStore(
        subscribeToToast,
        getToastSnapshot,
        getToastSnapshot,
    );
    const insets = useSafeAreaInsets();

    useEffect(() => {
        if (!toast) return;

        const timeout = setTimeout(() => {
            dismissToast(toast.id);
        }, toast.durationMs);

        return () => {
            clearTimeout(timeout);
        };
    }, [toast]);

    return (
        <View style={styles.root}>
            {children}
            {toast && (
                <View
                    pointerEvents="box-none"
                    style={[styles.viewport, { bottom: insets.bottom + 16 }]}
                >
                    <View accessibilityRole="alert">
                        <Toast
                            action={
                                <Action
                                    label="Dismiss"
                                    variant="secondary"
                                    onPress={() => dismissToast(toast.id)}
                                />
                            }
                        >
                            <Text variant="body">{toast.message}</Text>
                        </Toast>
                    </View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    viewport: {
        position: "absolute",
        left: 16,
        right: 16,
        zIndex: 1000,
        elevation: 8,
    },
});
