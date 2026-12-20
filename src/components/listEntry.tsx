import { type FC, useRef, useState } from "react";
import type { TextInputInstance } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import {
    Field,
    FieldAction,
    FieldRow,
    FieldSurface,
    FieldTextInput,
} from "@reillymc/react-native-components/forms";

import { defineStyles, useStyles } from "@/theme";

interface ListEntryProps {
    onAdd: (value: string) => void;
    placeholder: string;
    actionAccessibilityLabel: string;
    maxLength?: number;
}

export const ListEntry: FC<ListEntryProps> = ({
    onAdd,
    placeholder,
    actionAccessibilityLabel,
    maxLength,
}) => {
    const styles = useStyles(createStyles);
    const inputRef = useRef<TextInputInstance>(null);
    const [value, setValue] = useState("");
    const trimmedValue = value.trim();
    const canAdd = trimmedValue.length > 0;

    const handleAdd = () => {
        inputRef.current?.blur();
        if (canAdd) {
            onAdd(trimmedValue);
            setValue("");
        }
    };

    return (
        <Field hideLabel>
            <FieldSurface
                theme={{
                    backgroundColor: "transparent",
                    borderRadius: 0,
                }}
            >
                <FieldRow style={styles.inputRow}>
                    <FieldTextInput
                        ref={inputRef}
                        placeholder={placeholder}
                        accessibilityLabel={placeholder}
                        maxLength={maxLength}
                        value={value}
                        onChangeText={setValue}
                        returnKeyType="done"
                        onSubmitEditing={handleAdd}
                    />
                    <FieldAction
                        accessibilityLabel={actionAccessibilityLabel}
                        iconSet={Octicons}
                        iconName="check"
                        style={canAdd ? undefined : styles.disabledFieldAction}
                        onPress={canAdd ? handleAdd : undefined}
                    />
                </FieldRow>
            </FieldSurface>
        </Field>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    inputRow: {
        alignItems: "center",
        gap: palette.spacing.small,
    },
    disabledFieldAction: {
        opacity: 0.4,
    },
}));
