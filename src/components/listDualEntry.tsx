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

interface ListDualEntryProps {
    onAdd: (firstValue: string, secondValue: string) => void;
    firstPlaceholder: string;
    secondPlaceholder: string;
    maxLength?: number;
}

export const ListDualEntry: FC<ListDualEntryProps> = ({
    onAdd,
    firstPlaceholder,
    secondPlaceholder,
    maxLength,
}) => {
    const styles = useStyles(createStyles);
    const firstRef = useRef<TextInputInstance>(null);
    const secondRef = useRef<TextInputInstance>(null);
    const [firstValue, setFirstValue] = useState("");
    const [secondValue, setSecondValue] = useState("");
    const trimmedFirstValue = firstValue.trim();
    const trimmedSecondValue = secondValue.trim();
    const canAdd =
        trimmedFirstValue.length > 0 && trimmedSecondValue.length > 0;

    const handleAdd = () => {
        firstRef.current?.blur();
        secondRef.current?.blur();
        if (canAdd) {
            onAdd(trimmedFirstValue, trimmedSecondValue);
            setFirstValue("");
            setSecondValue("");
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
                        ref={firstRef}
                        placeholder={firstPlaceholder}
                        accessibilityLabel={firstPlaceholder}
                        maxLength={maxLength}
                        value={firstValue}
                        onChangeText={setFirstValue}
                        returnKeyType="next"
                        onSubmitEditing={() => secondRef.current?.focus()}
                    />
                    <FieldTextInput
                        ref={secondRef}
                        placeholder={secondPlaceholder}
                        accessibilityLabel={secondPlaceholder}
                        maxLength={maxLength}
                        value={secondValue}
                        onChangeText={setSecondValue}
                        returnKeyType="done"
                        onSubmitEditing={handleAdd}
                    />
                    <FieldAction
                        iconSet={Octicons}
                        iconName="check"
                        accessibilityLabel="Add friend"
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
