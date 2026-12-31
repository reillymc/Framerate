export interface DatePickerProps {
    accessibilityLabel?: string;
    disabled?: boolean;
    maximumDate?: Date;
    onChange: (date: Date) => void;
    value: Date;
}
