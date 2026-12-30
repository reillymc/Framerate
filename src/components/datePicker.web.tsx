import type { ChangeEvent, CSSProperties } from "react";
import { useColorScheme } from "react-native";
import {
    useComponentThemes,
    usePalette,
} from "@reillymc/react-native-components/theme";

import type { DatePickerProps } from "./datePicker.types";

const pad = (value: number) => value.toString().padStart(2, "0");

const formatDateValue = (date: Date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const parseDateValue = (value: string) => {
    const [year, month, day] = value.split("-").map(Number);

    if (!(year && month && day)) return undefined;

    const date = new Date(year, month - 1, day, 12);
    const isValid =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    return isValid ? date : undefined;
};

export const DatePicker = ({
    accessibilityLabel = "Date",
    disabled,
    maximumDate,
    onChange,
    value,
}: DatePickerProps) => {
    const { field } = useComponentThemes();
    const palette = usePalette();
    const colorScheme = useColorScheme();
    const maxValue = maximumDate ? formatDateValue(maximumDate) : undefined;

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const nextValue = event.currentTarget.value;
        if (!nextValue || (maxValue && nextValue > maxValue)) return;

        const nextDate = parseDateValue(nextValue);
        if (nextDate) onChange(nextDate);
    };

    const style: CSSProperties = {
        minHeight: field.surface.minHeight.regular,
        padding: field.surface.padding,
        borderRadius: field.surface.borderRadius,
        borderWidth: field.surface.borderWidth,
        borderStyle: "solid",
        borderColor: field.surface.borderColor as string,
        backgroundColor: field.surface.backgroundColor as string,
        color: field.text.color as string,
        fontFamily: field.text.fontFamily,
        fontSize: field.text.fontSize,
        fontWeight: field.text.fontWeight,
        colorScheme: colorScheme ?? "light",
        boxSizing: "border-box",
        outlineColor: palette.color.primary as string,
    };

    return (
        <input
            type="date"
            aria-label={accessibilityLabel}
            disabled={disabled}
            max={maxValue}
            value={formatDateValue(value)}
            onChange={handleChange}
            style={style}
        />
    );
};
