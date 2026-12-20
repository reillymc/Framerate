import { useCallback, useMemo, useState } from "react";
import { useRouter } from "expo-router";
import type {
    SelectionInputProps,
    ValueItem,
} from "@reillymc/react-native-components/forms";

import {
    type SelectionMode,
    useSelectionModalContext,
} from "@/modules/selectionModal";

type UseSelectionModalParams<T> = {
    selectionMode: SelectionInputProps<T>["selectionMode"];
    items: ReadonlyArray<ValueItem<T>>;
    key: string;
    label: string;
    placeholder?: string;
    initialSelection?: ValueItem<T>[];
};

export const useSelectionModal = <T>({
    initialSelection,
    label,
    items,
    placeholder,
    selectionMode,
}: UseSelectionModalParams<T>) => {
    const router = useRouter();
    const { openSelection } = useSelectionModalContext();

    const [tempSelectedItems, setTempSelectedItems] =
        useState<ValueItem<T>[]>();

    const selectedWithInitial = useMemo(
        () => tempSelectedItems ?? initialSelection ?? [],
        [tempSelectedItems, initialSelection],
    );

    const openSelectionModal = useCallback(() => {
        openSelection({
            items: items as unknown as ValueItem[],
            selection: selectedWithInitial as unknown as ValueItem[],
            selectionMode: selectionMode as SelectionMode,
            label,
            placeholder,
            onApply: (next) => {
                setTempSelectedItems(next as unknown as ValueItem<T>[]);
            },
        });

        router.push("/selection-modal");
    }, [
        items,
        label,
        openSelection,
        placeholder,
        router,
        selectedWithInitial,
        selectionMode,
    ]);

    return {
        selectedItems: selectedWithInitial,
        openSelectionModal,
    };
};
