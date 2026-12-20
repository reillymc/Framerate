import type { FC } from "react";
import { View } from "react-native";
import DateTimePicker from "@expo/ui/community/datetime-picker";
import {
    ComboboxInput,
    RatingInput,
    SelectionInput,
    TextInput,
    ToggleInput,
    type ValueItem,
} from "@reillymc/react-native-components/forms";
import { CollapsiblePanel } from "@reillymc/react-native-components/layout";
import { usePalette } from "@reillymc/react-native-components/theme";

import { Accordion } from "@/components";
import { defineStyles, useStyles } from "@/theme";

import { AbsoluteRatingScale } from "../models";

interface ReviewFormProps {
    includeDate: boolean;
    includeReview: boolean;
    rating: number | undefined;
    date: Date;
    description: string | undefined;
    venue: string | undefined;
    starCount: number;
    company: ValueItem[];
    venueOptions: string[];
    onIncludeReviewChange: (includeReview: boolean) => void;
    onIncludeDateChange: (includeDate: boolean) => void;
    onRatingChange: (rating: number) => void;
    onDateChange: (date: Date) => void;
    onDescriptionChange: (description: string) => void;
    onVenueChange: (venue: string) => void;
    onCompanyPress: () => void;
}

export const ReviewForm: FC<ReviewFormProps> = ({
    includeReview,
    includeDate,
    rating = 0,
    date,
    description,
    venue,
    company,
    venueOptions,
    starCount,
    onIncludeReviewChange,
    onIncludeDateChange,
    onRatingChange,
    onDateChange,
    onDescriptionChange,
    onVenueChange,
    onCompanyPress,
}) => {
    const palette = usePalette();
    const styles = useStyles(createStyles);

    return (
        <>
            <View style={styles.dateRow}>
                <ToggleInput
                    label="Date"
                    value={includeDate}
                    onChange={onIncludeDateChange}
                />
                <CollapsiblePanel collapsed={!includeDate}>
                    <DateTimePicker
                        value={date}
                        mode="date"
                        presentation="dialog"
                        disabled={!includeDate}
                        maximumDate={new Date()}
                        onValueChange={(_, newDate) =>
                            newDate && onDateChange(newDate)
                        }
                        accentColor={palette.color.primary as string}
                    />
                </CollapsiblePanel>
            </View>
            <ToggleInput
                label="Review"
                value={includeReview}
                onChange={onIncludeReviewChange}
            />
            <Accordion
                collapsed={!includeReview}
                style={styles.reviewInputContainer}
            >
                <RatingInput
                    style={styles.rating}
                    value={rating}
                    scale={AbsoluteRatingScale}
                    max={starCount}
                    onChange={onRatingChange}
                />
                <TextInput
                    value={description}
                    onChangeText={onDescriptionChange}
                    multiline
                    style={styles.input}
                    theme={{
                        surface: {
                            minHeight: { regular: 80, compact: 80 },
                        },
                    }}
                    maxLength={1200}
                />
            </Accordion>
            <ComboboxInput
                label="Venue"
                menuMount="inline"
                minimumSearchLength={0}
                inputValue={venue}
                onInputChange={({ inputValue }) => onVenueChange(inputValue)}
                maxSuggestionCount={3}
                onChange={({ value }) => {
                    onVenueChange(value ?? "");
                }}
                value={venue}
                style={styles.input}
                clearButtonMode="while-editing"
                allowsCustomValue
                items={venueOptions.map((venue) => ({
                    value: venue,
                    label: venue,
                }))}
                maxLength={80}
            />
            <SelectionInput
                label="Company"
                selectionMode="multi"
                selection={company}
                style={styles.input}
                onAdd={onCompanyPress}
            />
        </>
    );
};

ReviewForm.displayName = "ReviewForm";

const createStyles = defineStyles(({ palette, theme }) => {
    return {
        dateRow: {
            marginBottom: palette.spacing.medium,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            minHeight: 34,
        },
        androidDatePicker: {
            backgroundColor: palette.color.surface,
            paddingVertical: palette.spacing.tiny,
            paddingHorizontal: palette.spacing.small,
            borderRadius: palette.border.radius.regular,
        },
        input: {
            marginBottom: palette.spacing.medium,
        },
        reviewInputContainer: {
            marginLeft:
                theme.toggleInput.label.gap +
                theme.toggleInput.indicator.surfaceSize.regular,
            marginBottom: palette.spacing.medium,
        },
        rating: {
            marginVertical: palette.spacing.medium,
        },
    };
});
