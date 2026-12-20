import { type FC, useRef, useState } from "react";
import { StyleSheet, type TextInputInstance } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import {
    Field,
    FieldAction,
    FieldRow,
    FieldSurface,
    FieldTextInput,
} from "@reillymc/react-native-components/forms";

import { type AppStylesContext, useStyles } from "@/theme";

interface ListEntryProps {
    onAdd: (value: string) => void;
    placeholder: string;
    maxLength?: number;
}

export const ListEntry: FC<ListEntryProps> = ({
    onAdd,
    placeholder,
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
                        iconSet={Octicons}
                        iconName="check"
                        accessibilityLabel="Add venue"
                        style={canAdd ? undefined : styles.disabledFieldAction}
                        onPress={canAdd ? handleAdd : undefined}
                    />
                </FieldRow>
            </FieldSurface>
        </Field>
    );
};

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        inputRow: {
            alignItems: "center",
            gap: spacing.small,
        },
        disabledFieldAction: {
            opacity: 0.4,
        },
    });
