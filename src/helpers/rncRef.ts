import type { RefObject } from "react";
import type { TextInputInstance } from "react-native";
import type {
    DropdownInputProps,
    TextInputProps,
} from "@reillymc/react-native-components";

type TextInputRef = RefObject<TextInputInstance | null>;

// Workaround for the legacy ref typings in @reillymc/react-native-components@0.10.4,
// which still reference the removed react-native TextInput instance type.
// Remove once @reillymc/react-native-components is upgraded.
export const asRncTextInputRef = (ref: TextInputRef) =>
    ref as unknown as TextInputProps["ref"];

export const asRncDropdownInputRef = (ref: TextInputRef) =>
    ref as unknown as DropdownInputProps["ref"];
