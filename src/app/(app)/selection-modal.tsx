import { type FC, useCallback, useEffect, useRef, useState } from "react";
import { FlatList, View } from "react-native";
import { Redirect, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Action } from "@reillymc/react-native-components/actions";
import { Tag, TagIcon } from "@reillymc/react-native-components/display";
import type { ValueItem } from "@reillymc/react-native-components/forms";
import { MenuItem } from "@reillymc/react-native-components/overlays";
import { Text } from "@reillymc/react-native-components/typography";
import { Stack } from "expo-router/stack";

import { HeaderDoneAction } from "@/components";
import { useSelectionModalContext } from "@/modules/selectionModal";
import { defineStyles, useStyles } from "@/theme";

const SelectionModal: FC = () => {
    const styles = useStyles(createStyles);
    const router = useRouter();
    const { request, applySelection, dismissSelection } =
        useSelectionModalContext();

    const hadRequest = useRef(Boolean(request));

    const [selectedItems, setSelectedItems] = useState<ValueItem[]>(
        () => request?.selection ?? [],
    );

    useEffect(() => {
        setSelectedItems(request?.selection ?? []);
    }, [request]);

    useEffect(() => {
        return () => {
            dismissSelection();
        };
    }, [dismissSelection]);

    const handleSelectItem = useCallback(
        (item: ValueItem) => {
            if (!request) return;

            if (request.selectionMode === "single") {
                applySelection([item]);
                router.back();
                return;
            }

            setSelectedItems((current) =>
                current.some((entry) => entry.value === item.value)
                    ? current.filter((entry) => entry.value !== item.value)
                    : [...current, item],
            );
        },
        [applySelection, request, router],
    );

    const handleDone = useCallback(() => {
        applySelection(selectedItems);
        router.back();
    }, [applySelection, router, selectedItems]);

    if (!request) {
        if (hadRequest.current) {
            return null;
        }
        return <Redirect href="/movies" />;
    }

    const placeholder = request.placeholder ?? "Select items";

    return (
        <>
            <Stack.Screen
                options={{
                    title: request.label,
                    headerLargeTitleEnabled: false,
                    headerRight: () => <HeaderDoneAction onDone={handleDone} />,
                }}
            />
            <FlatList
                data={request.items}
                contentInsetAdjustmentBehavior="always"
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    request.selectionMode === "multi" ? (
                        <View style={styles.selectionDisplay}>
                            {!!selectedItems.length && (
                                <View style={styles.clearButton}>
                                    <Action
                                        label="Clear"
                                        onPress={() => setSelectedItems([])}
                                    />
                                </View>
                            )}
                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item) => item.value.toString()}
                                data={selectedItems}
                                contentContainerStyle={
                                    styles.previewTagContainer
                                }
                                ListEmptyComponent={
                                    <Text
                                        variant="caption"
                                        style={styles.previewPlaceholder}
                                    >
                                        {placeholder}
                                    </Text>
                                }
                                renderItem={({ item }) => (
                                    <Tag
                                        label={item.label}
                                        tone="light"
                                        icon={
                                            <TagIcon
                                                iconSet={Octicons}
                                                iconName="x-circle-fill"
                                            />
                                        }
                                        onPress={() => handleSelectItem(item)}
                                    />
                                )}
                            />
                        </View>
                    ) : undefined
                }
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <MenuItem
                            label={item.label}
                            description={item.description}
                            searchValue={
                                selectedItems.find(
                                    (selectedItem) =>
                                        selectedItem.value === item.value,
                                )?.label
                            }
                            onPress={() => handleSelectItem(item)}
                        />
                    </View>
                )}
            />
        </>
    );
};

export default SelectionModal;

const createStyles = defineStyles(({ palette, appTheme, theme }) => ({
    list: {
        paddingBottom: appTheme.page.bottom,
    },

    item: {
        paddingHorizontal: palette.spacing.small,
    },
    selectionDisplay: {
        flexDirection: "row",
        marginTop: palette.spacing.tiny,
        marginBottom: palette.spacing.medium,
        overflow: "hidden",
    },
    previewTagContainer: {
        paddingLeft: theme.field.surface.padding,
        paddingVertical: palette.spacing.tiny,
        height: 48,
        gap: palette.spacing.small,
    },
    previewPlaceholder: {
        alignSelf: "center",
        paddingLeft: theme.field.surface.padding,
    },
    clearButton: {
        paddingHorizontal: palette.spacing.medium,
        marginVertical: palette.spacing.tiny + 2,
        borderRightColor: palette.color.border,
        borderRightWidth: 1,
        justifyContent: "center",
    },
}));
