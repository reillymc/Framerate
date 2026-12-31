import { type FC, useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import type { NativeStackNavigationOptions } from "expo-router";
import { Link, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconButton } from "@reillymc/react-native-components/actions";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { NAVIGATION_BAR_HEIGHT, WEB_PAGE_MAX_WIDTH } from "@/constants/layout";
import { defineStyles, useStyles } from "@/theme";

import { ContentStateView } from "./contentStateView";
import { HeaderIconAction } from "./headerIconAction";
import { Logo } from "./logo";
import type { ScreenLayoutProps } from "./screenLayout.types";

type SearchOptions = NativeStackNavigationOptions["headerSearchBarOptions"];

const renderHeaderItem = (item: NativeStackNavigationOptions["headerLeft"]) => {
    if (typeof item === "function") {
        return item({} as never);
    }

    return item;
};

const WebSearchField: FC<{
    searchOptions: NonNullable<SearchOptions>;
    value: string;
    onChangeText: (text: string) => void;
    onCancel: () => void;
}> = ({ searchOptions, value, onChangeText, onCancel }) => {
    const styles = useStyles(createStyles);
    const palette = usePalette();
    const blurTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    useEffect(() => {
        return () => {
            if (blurTimeout.current) clearTimeout(blurTimeout.current);
        };
    }, []);

    const handleChangeText = (text: string) => {
        if (blurTimeout.current) clearTimeout(blurTimeout.current);
        onChangeText(text);
    };

    const handleBlur = () => {
        searchOptions.onBlur?.({ nativeEvent: {} } as never);

        if (value) return;

        blurTimeout.current = setTimeout(() => {
            searchOptions.onCancelButtonPress?.({
                nativeEvent: {},
            } as never);
        }, 0);
    };

    return (
        <View style={styles.searchContainer}>
            <TextInput
                accessibilityLabel={searchOptions.placeholder ?? "Search"}
                placeholder={searchOptions.placeholder ?? "Search"}
                placeholderTextColor={palette.color.mutedForeground}
                value={value}
                onChangeText={handleChangeText}
                onFocus={() =>
                    searchOptions.onFocus?.({ nativeEvent: {} } as never)
                }
                onBlur={handleBlur}
                style={styles.searchInput}
            />
            {!!value && (
                <HeaderIconAction
                    accessibilityLabel="Clear search"
                    iconSet={Octicons}
                    iconName="x"
                    onPress={onCancel}
                />
            )}
        </View>
    );
};

const WebPageHeader: FC<{
    title?: string;
    headerLeft?: ReturnType<typeof renderHeaderItem>;
    headerRight?: ReturnType<typeof renderHeaderItem>;
}> = ({ title, headerLeft, headerRight }) => {
    const styles = useStyles(createStyles);

    if (!(title || headerLeft || headerRight)) {
        return null;
    }

    return (
        <View style={styles.pageHeader}>
            <View style={styles.pageHeaderContent}>
                <View style={styles.pageHeaderLeft}>
                    {headerLeft}
                    {!!title && (
                        <Text
                            variant="heading"
                            numberOfLines={1}
                            style={styles.title}
                        >
                            {title}
                        </Text>
                    )}
                </View>
                <View style={styles.pageHeaderRight}>{headerRight}</View>
            </View>
        </View>
    );
};

export const ScreenLayout: FC<ScreenLayoutProps> = ({
    options,
    headerSearchValue,
    tail,
    empty,
    errored,
    loading,
    search,
    children,
    isEmpty,
    isErrored,
    isLoading,
    webModal,
    isSearching,
}) => {
    const styles = useStyles(createStyles);
    const router = useRouter();
    const [localSearchValue, setLocalSearchValue] = useState("");

    const title =
        typeof options?.title === "string" ? options.title : undefined;
    const headerLeft = renderHeaderItem(options?.headerLeft);
    const headerRight = renderHeaderItem(options?.headerRight);
    const searchOptions = options?.headerSearchBarOptions;
    const searchValue = headerSearchValue ?? localSearchValue;
    const hasPageHeader = Boolean(title || headerLeft || headerRight);

    const handleSearchChange = (text: string) => {
        if (headerSearchValue === undefined) {
            setLocalSearchValue(text);
        }
        searchOptions?.onChangeText?.({ nativeEvent: { text } } as never);
    };

    const handleSearchCancel = () => {
        searchOptions?.onCancelButtonPress?.({ nativeEvent: {} } as never);
        handleSearchChange("");
    };

    return (
        <>
            {!webModal && (
                <>
                    <View
                        style={[
                            styles.navigationBar,
                            !hasPageHeader && styles.navigationBarBorder,
                        ]}
                    >
                        <View style={styles.navigationBarContent}>
                            <View style={styles.headerLeftGroup}>
                                <Link href="/movies" asChild>
                                    <Logo withTitle />
                                </Link>
                            </View>
                            <View style={styles.headerRightGroup}>
                                {searchOptions && (
                                    <WebSearchField
                                        searchOptions={searchOptions}
                                        value={searchValue}
                                        onChangeText={handleSearchChange}
                                        onCancel={handleSearchCancel}
                                    />
                                )}
                            </View>
                        </View>
                    </View>
                    <WebPageHeader
                        title={title}
                        headerLeft={headerLeft}
                        headerRight={headerRight}
                    />
                </>
            )}
            {webModal && (
                <>
                    <Pressable
                        accessibilityLabel="Close modal"
                        style={styles.modalBackdrop}
                        onPress={() => router.back()}
                    />
                    <View style={styles.modalControlsContainer}>
                        <View style={styles.modalControlsRow}>
                            {!headerRight && (
                                <IconButton
                                    accessibilityLabel="Close"
                                    iconSet={Octicons}
                                    iconName="x-circle"
                                    onPress={router.back}
                                />
                            )}
                            {headerRight}
                        </View>
                    </View>
                </>
            )}
            <View
                pointerEvents={webModal ? "box-none" : "auto"}
                style={styles.body}
            >
                <ContentStateView
                    isLoading={isLoading}
                    isErrored={isErrored}
                    isEmpty={isEmpty}
                    loading={loading}
                    errored={errored}
                    empty={empty}
                >
                    {isSearching ? (search ?? children) : children}
                </ContentStateView>
            </View>
            {tail}
        </>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    navigationBar: {
        width: "100%",
        alignItems: "center",
        backgroundColor: palette.color.surface,
    },
    navigationBarBorder: {
        borderBottomColor: palette.color.border,
        borderBottomWidth: palette.border.width.regular,
    },
    navigationBarContent: {
        width: "100%",
        maxWidth: WEB_PAGE_MAX_WIDTH,
        height: NAVIGATION_BAR_HEIGHT,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: palette.spacing.large,
        gap: palette.spacing.medium,
    },
    headerLeftGroup: {
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.small,
        flexShrink: 1,
    },
    headerRightGroup: {
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.small,
        flexShrink: 1,
    },
    pageHeader: {
        width: "100%",
        alignItems: "center",
        backgroundColor: palette.color.surface,
        borderBottomColor: palette.color.border,
        borderBottomWidth: palette.border.width.regular,
    },
    pageHeaderContent: {
        width: "100%",
        maxWidth: WEB_PAGE_MAX_WIDTH,
        minHeight: 56,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: palette.spacing.large,
        paddingVertical: palette.spacing.small,
        gap: palette.spacing.medium,
    },
    pageHeaderLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.small,
        flexShrink: 1,
    },
    pageHeaderRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.small,
    },
    title: {
        flexShrink: 1,
        color: palette.color.foreground,
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: palette.spacing.tiny,
        flexShrink: 1,
    },
    searchInput: {
        height: 40,
        width: 240,
        minWidth: 140,
        flexShrink: 1,
        borderRadius: palette.border.radius.regular,
        backgroundColor: palette.color.inset,
        color: palette.color.foreground,
        paddingHorizontal: palette.spacing.medium,
        fontSize: palette.font.size.small,
    },
    body: {
        flex: 1,
        width: "100%",
        maxWidth: WEB_PAGE_MAX_WIDTH,
        alignSelf: "center",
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
        paddingTop: palette.spacing.small,
        paddingHorizontal: palette.spacing.medium,
    },
    modalControlsRow: {
        flexDirection: "row",
        alignItems: "center",
    },
}));
