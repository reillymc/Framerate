import { useCallback, useMemo, useRef, useState } from "react";
import { View, type ViewInstance } from "react-native";
import {
    SelectionInput as RncSelectionInput,
    type SelectionInputProps,
    type ValueItem,
} from "@reillymc/react-native-components/forms";

import { SelectionSheet } from "./selectionSheet";

type BaseSelectionPickerProps<T> = Omit<
    SelectionInputProps<T>,
    "selection" | "selectionMode" | "onAdd" | "onRemoveItem"
> & {
    items: ReadonlyArray<ValueItem<T>>;
    sheetTitle?: string;
    sheetPlaceholder?: string;
    onAdd?: () => void;
    onRemoveItem?: (item: ValueItem<T> | undefined) => void;
};

type SingleSelectionPickerProps<T> = BaseSelectionPickerProps<T> & {
    selectionMode: "single";
    selection?: ValueItem<T>;
    onSelectionChange: (selection: ValueItem<T> | undefined) => void;
};

type MultiSelectionPickerProps<T> = BaseSelectionPickerProps<T> & {
    selectionMode: "multi";
    selection?: ReadonlyArray<ValueItem<T>>;
    onSelectionChange: (selection: ValueItem<T>[]) => void;
};

export type SelectionPickerProps<T> =
    | SingleSelectionPickerProps<T>
    | MultiSelectionPickerProps<T>;

/**
 * A controlled wrapper around RNC's SelectionInput that opens an in-place
 * bottom sheet.
 */
export function SelectionPicker<T>(props: SelectionPickerProps<T>) {
    const {
        items,
        onSelectionChange,
        sheetTitle,
        sheetPlaceholder,
        onAdd,
        onRemoveItem,
        selectionMode,
        selection,
        disabled,
        readOnly,
        ...inputProps
    } = props;

    const [isOpen, setIsOpen] = useState(false);
    const anchorRef = useRef<ViewInstance>(null);

    const selectedItems = useMemo<ValueItem[]>(() => {
        if (selectionMode === "single") {
            const single = selection as ValueItem<T> | undefined;
            return single ? [single as unknown as ValueItem] : [];
        }

        return [
            ...((selection as ReadonlyArray<ValueItem<T>> | undefined) ?? []),
        ] as unknown as ValueItem[];
    }, [selection, selectionMode]);

    const notifySelection = useCallback(
        (next: ValueItem[]) => {
            if (selectionMode === "single") {
                (
                    onSelectionChange as (
                        value: ValueItem<T> | undefined,
                    ) => void
                )(next[0] as unknown as ValueItem<T> | undefined);
                return;
            }

            (onSelectionChange as (value: ValueItem<T>[]) => void)(
                next as unknown as ValueItem<T>[],
            );
        },
        [onSelectionChange, selectionMode],
    );

    const handleOpen = useCallback(() => {
        if (disabled || readOnly) return;

        setIsOpen(true);
        onAdd?.();
    }, [disabled, onAdd, readOnly]);

    const handleSelectItem = useCallback(
        (item: ValueItem) => {
            if (selectionMode === "single") {
                setIsOpen(false);
                notifySelection([item]);
                return;
            }

            const next = selectedItems.some(
                (entry) => entry.value === item.value,
            )
                ? selectedItems.filter((entry) => entry.value !== item.value)
                : [...selectedItems, item];

            notifySelection(next);
        },
        [notifySelection, selectedItems, selectionMode],
    );

    const handleDone = useCallback(() => {
        setIsOpen(false);
    }, []);

    const handleClear = useCallback(() => {
        notifySelection([]);
    }, [notifySelection]);

    const handleDismiss = useCallback(() => {
        setIsOpen(false);
    }, []);

    const handleRemoveItem = useCallback(
        (item: ValueItem<T> | undefined) => {
            onRemoveItem?.(item);

            if (!item || selectionMode !== "multi") return;

            const current =
                (selection as ReadonlyArray<ValueItem<T>> | undefined) ?? [];
            const next = current.filter((entry) => entry.value !== item.value);

            (onSelectionChange as (value: ValueItem<T>[]) => void)(next);
        },
        [onRemoveItem, onSelectionChange, selection, selectionMode],
    );

    const selectionInputProps = {
        ...inputProps,
        selection,
        selectionMode,
        disabled,
        readOnly,
        onAdd: handleOpen,
        onRemoveItem: handleRemoveItem,
    } as unknown as SelectionInputProps<T>;

    const label =
        typeof inputProps.label === "string" ? inputProps.label : "Select";

    return (
        <>
            <View ref={anchorRef} collapsable={false} aria-expanded={isOpen}>
                <RncSelectionInput {...selectionInputProps} />
            </View>
            <SelectionSheet
                isPresented={isOpen}
                title={sheetTitle ?? label}
                placeholder={sheetPlaceholder}
                items={items as unknown as ReadonlyArray<ValueItem>}
                selectedItems={selectedItems}
                selectionMode={selectionMode}
                onSelectItem={handleSelectItem}
                onClear={handleClear}
                onDone={handleDone}
                onDismiss={handleDismiss}
                anchorRef={anchorRef}
            />
        </>
    );
}

SelectionPicker.displayName = "SelectionPicker";
