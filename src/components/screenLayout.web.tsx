import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import { Link, useRouter, useSegments } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconButton } from "@reillymc/react-native-components/actions";

import { NAVIGATION_BAR_HEIGHT } from "@/constants/layout";
import { useSession } from "@/modules/auth";
import { defineStyles, useStyles } from "@/theme";

import { Logo } from "./logo";
import type { ScreenLayoutProps } from "./screenLayout.types";

export const ScreenLayout: FC<ScreenLayoutProps> = ({
    meta,
    tail,
    empty,
    errored,
    loading,
    search,
    children,
    isEmpty,
    isErrored,
    isLoading,
    options,
    isSearching,
}) => {
    const styles = useStyles(createStyles);
    const router = useRouter();
    const { session } = useSession();

    const segments = useSegments();
    const profileActive = segments.at(-1) === "profile";

    if (isLoading) {
        return (
            <>
                {meta}
                {loading}
            </>
        );
    }

    if (isErrored) {
        return (
            <>
                {meta}
                {errored}
            </>
        );
    }

    if (isEmpty) {
        return (
            <>
                {meta}
                {empty}
            </>
        );
    }

    if (isSearching) {
        return (
            <>
                {meta}
                {search}
            </>
        );
    }

    return (
        <>
            {meta}
            {!options?.web.modal && (
                <View style={styles.navigationBar}>
                    <Link href="/movies" asChild>
                        <Logo withTitle />
                    </Link>
                    {session && (
                        <IconButton
                            accessibilityLabel="Profile"
                            iconSet={Octicons}
                            iconName="person"
                            onPress={() =>
                                router.push({ pathname: "/profile" })
                            }
                            disabled={profileActive}
                        />
                    )}
                </View>
            )}
            {options?.web.modal && (
                <>
                    <View style={styles.modalBackdrop} />
                    <View style={styles.modalControlsContainer}>
                        <IconButton
                            accessibilityLabel="Close"
                            iconSet={Octicons}
                            iconName="x-circle"
                            style={{ margin: 20 }}
                            onPress={router.back}
                        />
                    </View>
                </>
            )}
            <View style={styles.body}>{children}</View>
            {tail}
        </>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    navigationBar: {
        height: NAVIGATION_BAR_HEIGHT,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: palette.spacing.large,
        gap: palette.spacing.medium,
        borderBottomColor: palette.color.border,
        borderBottomWidth: palette.border.width.regular,
        backgroundColor: palette.color.surface,
    },
    body: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "center",
    },
    modalBackdrop: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "#00000055",
    },
    modalControlsContainer: {
        position: "absolute",
        alignSelf: "center",
        alignItems: "flex-end",
        top: 140,
        zIndex: 1,
        width: 480,
        maxWidth: "90%",
    },
}));
