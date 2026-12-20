import { type FC, useCallback, useMemo } from "react";
import { FlatList, View } from "react-native";
import { Stack, useGlobalSearchParams, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Action } from "@reillymc/react-native-components/actions";
import { Tag, TagIcon } from "@reillymc/react-native-components/display";
import type { ValueItem } from "@reillymc/react-native-components/forms";
import { MenuItem } from "@reillymc/react-native-components/overlays";
import { Text } from "@reillymc/react-native-components/typography";

import { HeaderDoneAction } from "@/components";
import { defineStyles, useStyles } from "@/theme";

const SelectionModal: FC = () => {
    const styles = useStyles(createStyles);
    const router = useRouter();

    const {
        items: rawItems,
        selection: rawSelection,
        selectionMode: rawSelectionMode,
        label,
        placeholder = "Select items",
    } = useGlobalSearchParams();

    const items = useMemo(() => {
        if (!rawItems || rawItems === "undefined" || Array.isArray(rawItems))
            return;

        return JSON.parse(rawItems);
    }, [rawItems]) as Array<ValueItem & { id?: string }>;

    const selectedItems = useMemo(() => {
        if (
            !rawSelection ||
            rawSelection === "undefined" ||
            Array.isArray(rawSelection)
        )
            return [];

        return JSON.parse(rawSelection) as Array<
            ValueItem | ValueItem<unknown>
        >;
    }, [rawSelection]);

    const selectionMode = useMemo(() => {
        switch (rawSelectionMode) {
            case "multi":
            case "single":
                return rawSelectionMode;
            default:
                return "single";
        }
    }, [rawSelectionMode]);

    const onSelectItem = useCallback(
        (item: ValueItem | ValueItem<unknown>) => {
            const newValue = selectedItems.some(
                (selectedItem) => selectedItem.value === item.value,
            )
                ? selectedItems.filter(
                      (selectedItem) => selectedItem.value !== item.value,
                  )
                : [...selectedItems, item];

            router.setParams({
                selection: JSON.stringify(newValue),
            });
        },
        [router, selectedItems],
    );

    const handleItemPress = (item: ValueItem | ValueItem<unknown>) => {
        onSelectItem(item);

        if (selectionMode === "single") {
            router.back();
        }
    };

    return (
        <>
            <Stack.Screen
                options={{
                    title: label as string,
                    headerLargeTitle: false,
                    headerRight: () => (
                        <HeaderDoneAction onDone={() => router.back()} />
                    ),
                }}
            />
            <FlatList
                data={items}
                contentInsetAdjustmentBehavior="always"
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    selectionMode === "multi" ? (
                        <View style={styles.selectionDisplay}>
                            {!!selectedItems.length && (
                                <View style={styles.clearButton}>
                                    <Action
                                        label="Clear"
                                        onPress={() =>
                                            router.setParams({
                                                selection: JSON.stringify([]),
                                            })
                                        }
                                    />
                                </View>
                            )}
                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item) =>
                                    "id" in item
                                        ? item.id
                                        : item.value.toString()
                                }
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
                                        onPress={() => handleItemPress(item)}
                                    />
                                )}
                            />
                        </View>
                    ) : undefined
                }
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <MenuItem
                            key={"id" in item ? item.id : item.value}
                            label={item.label}
                            description={item.description}
                            searchValue={
                                selectedItems.find(
                                    (selectedItem) =>
                                        selectedItem.value === item.value,
                                )?.label
                            }
                            onPress={() => handleItemPress(item)}
                        />
                    </View>
                )}
            />
        </>
    );
};

export default SelectionModal;

const createStyles = defineStyles(({ palette, appTheme, theme }) => ({
    headerAction: {
        marginHorizontal: appTheme.header.actionHorizontal,
    },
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
