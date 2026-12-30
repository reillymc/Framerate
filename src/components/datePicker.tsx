import DateTimePicker from "@expo/ui/community/datetime-picker";
import { usePalette } from "@reillymc/react-native-components/theme";

import type { DatePickerProps } from "./datePicker.types";

export const DatePicker = ({
    disabled,
    maximumDate,
    onChange,
    value,
}: DatePickerProps) => {
    const palette = usePalette();

    return (
        <DateTimePicker
            value={value}
            mode="date"
            presentation="dialog"
            disabled={disabled}
            maximumDate={maximumDate}
            onValueChange={(_, newDate) => onChange(newDate)}
            accentColor={palette.color.primary as string}
        />
    );
};
