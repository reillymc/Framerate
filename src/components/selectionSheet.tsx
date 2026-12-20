import { type FC, type RefObject, useCallback } from "react";
import { View, type ViewInstance } from "react-native";
import {
    BottomSheet,
    BottomSheetFlatList,
} from "@expo/ui/community/bottom-sheet";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Action } from "@reillymc/react-native-components/actions";
import { Tag, TagIcon } from "@reillymc/react-native-components/display";
import type { ValueItem } from "@reillymc/react-native-components/forms";
import { MenuItem } from "@reillymc/react-native-components/overlays";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

export type SelectionSheetProps = {
    isPresented: boolean;
    title: string;
    placeholder?: string;
    items: ReadonlyArray<ValueItem>;
    selectedItems: ValueItem[];
    selectionMode: "single" | "multi";
    onSelectItem: (item: ValueItem) => void;
    onClear: () => void;
    onDone: () => void;
    onDismiss: () => void;
    anchorRef?: RefObject<ViewInstance | null>;
};

export const SelectionSheet: FC<SelectionSheetProps> = ({
    isPresented,
    title,
    placeholder = "Select items",
    items,
    selectedItems,
    selectionMode,
    onSelectItem,
    onClear,
    onDone,
    onDismiss,
}) => {
    const styles = useStyles(createStyles);
    const palette = usePalette();

    const handleSelect = useCallback(
        (item: ValueItem) => onSelectItem(item),
        [onSelectItem],
    );

    const handleClear = useCallback(() => onClear(), [onClear]);

    return (
        <BottomSheet
            index={isPresented ? 0 : -1}
            snapPoints={["50%", "100%"]}
            enablePanDownToClose
            onDismiss={onDismiss}
            backgroundStyle={{ backgroundColor: palette.color.surface }}
            testID="selection-sheet"
        >
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text
                        variant="heading"
                        numberOfLines={1}
                        style={styles.title}
                    >
                        {title}
                    </Text>
                    <Action label="Done" onPress={onDone} />
                </View>
                <BottomSheetFlatList
                    data={items}
                    keyExtractor={(item) => item.value.toString()}
                    contentContainerStyle={styles.list}
                    keyboardShouldPersistTaps="handled"
                    ListHeaderComponent={
                        selectionMode === "multi" ? (
                            <View style={styles.selectionDisplay}>
                                {!!selectedItems.length && (
                                    <View style={styles.clearButton}>
                                        <Action
                                            label="Clear"
                                            onPress={handleClear}
                                        />
                                    </View>
                                )}
                                <BottomSheetFlatList
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    keyExtractor={(item) =>
                                        item.value.toString()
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
                                            onPress={() => handleSelect(item)}
                                        />
                                    )}
                                />
                            </View>
                        ) : undefined
                    }
                    ListEmptyComponent={
                        <Text variant="body" style={styles.empty}>
                            No options available
                        </Text>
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
                                onPress={() => handleSelect(item)}
                            />
                        </View>
                    )}
                />
            </View>
        </BottomSheet>
    );
};

const createStyles = defineStyles(({ palette, appTheme, theme }) => ({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: palette.spacing.medium,
        paddingVertical: palette.spacing.small,
        borderBottomColor: palette.color.border,
        borderBottomWidth: 1,
        gap: palette.spacing.small,
    },
    title: {
        flex: 1,
    },
    list: {
        paddingBottom: appTheme.page.bottom,
    },
    item: {
        paddingHorizontal: palette.spacing.small,
    },
    empty: {
        paddingHorizontal: palette.spacing.medium,
        paddingVertical: palette.spacing.large,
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
