import { StyleSheet, View } from "react-native";
import { Link } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";

import { ScreenLayout } from "@/components";

export default function NotFoundScreen() {
    return (
        <ScreenLayout>
            <View style={styles.container}>
                <Text variant="title">Page not found</Text>
                <Link href="/" style={styles.link}>
                    <Text variant="heading" style={styles.linkText}>
                        Go home
                    </Text>
                </Link>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        padding: 24,
    },
    link: {
        marginTop: 8,
    },
    linkText: {
        textDecorationLine: "underline",
    },
});
