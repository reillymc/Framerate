import { createContext, useContext } from "react";
import type { ValueItem } from "@reillymc/react-native-components/forms";

export type SelectionMode = "single" | "multi";

export type SelectionRequest = {
    items: ReadonlyArray<ValueItem>;
    selection: ValueItem[];
    selectionMode: SelectionMode;
    label: string;
    placeholder?: string;
    onApply: (items: ValueItem[]) => void;
};

export type SelectionModalContextValue = {
    request?: SelectionRequest;
    openSelection: (request: SelectionRequest) => void;
    applySelection: (items: ValueItem[]) => void;
    dismissSelection: () => void;
};

export const SelectionModalContext = createContext<SelectionModalContextValue>({
    openSelection: () => null,
    applySelection: () => null,
    dismissSelection: () => null,
});

export const useSelectionModalContext = () => useContext(SelectionModalContext);
