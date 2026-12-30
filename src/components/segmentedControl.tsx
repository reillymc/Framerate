import type { ComponentType } from "react";
import { Platform } from "react-native";
import RnSegmentedControl, {
    type SegmentedControlProps,
} from "@react-native-segmented-control/segmented-control";
import type {
    FieldComponentProps,
    ValueItem,
} from "@reillymc/react-native-components/forms";
import { Field } from "@reillymc/react-native-components/forms";
import {
    useComponentThemes,
    usePalette,
} from "@reillymc/react-native-components/theme";

interface SegmentedControlComponentProps<T extends string | number>
    extends FieldComponentProps {
    options: ValueItem<T>[];
    value: T;
    onChange: (e: ValueItem<T>) => void;
}

// Workaround for the package's legacy typings which reference the removed
// NativeMethods type from react-native.
const TypedSegmentedControl =
    RnSegmentedControl as unknown as ComponentType<SegmentedControlProps>;

export const SegmentedControl = <T extends string | number>({
    options,
    value,
    onChange,
    ...fieldProps
}: SegmentedControlComponentProps<T>) => {
    const palette = usePalette();
    const { field } = useComponentThemes();

    const selectedIndex = options.findIndex((option) => option.value === value);

    return (
        <Field {...fieldProps}>
            <TypedSegmentedControl
                enabled={!(fieldProps.disabled || fieldProps.readOnly)}
                values={options.map((option) => option.label)}
                selectedIndex={selectedIndex}
                fontStyle={{
                    fontFamily: palette.font.family.sans,
                    color: palette.color.foreground as string,
                }}
                backgroundColor={palette.color.inset as string}
                tintColor={palette.color.background as string}
                activeFontStyle={{
                    fontFamily: palette.font.family.sans,
                    fontWeight: "600",
                    color: palette.color.foreground as string,
                }}
                style={{
                    height: fieldProps.variant === "compact" ? 36 : 48,
                    borderRadius: Platform.select({
                        ios: (fieldProps.variant === "compact" ? 36 : 48) / 2,
                        web: field.surface.borderRadius,
                    }),
                }}
                onChange={({ nativeEvent }) => {
                    const value = options[nativeEvent.selectedSegmentIndex];
                    if (value) {
                        onChange(value);
                    }
                }}
            />
        </Field>
    );
};
