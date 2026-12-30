import type { FC } from "react";
import { View } from "react-native";
import DateTimePicker from "@expo/ui/community/datetime-picker";
import {
    ComboboxInput,
    RatingInput,
    TextInput,
    ToggleInput,
    type ValueItem,
} from "@reillymc/react-native-components/forms";
import {
    CollapsiblePanel,
    HorizontalCollapsiblePanel,
} from "@reillymc/react-native-components/layout";
import { usePalette } from "@reillymc/react-native-components/theme";

import { InputSkeleton, SelectionPicker } from "@/components";
import { getErrorSummary } from "@/services/errors";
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
    companyOptions: ReadonlyArray<ValueItem>;
    venueOptions: string[];
    isCompanyLoading?: boolean;
    isCompanyError?: boolean;
    companyError?: unknown;
    onIncludeReviewChange: (includeReview: boolean) => void;
    onIncludeDateChange: (includeDate: boolean) => void;
    onRatingChange: (rating: number) => void;
    onDateChange: (date: Date) => void;
    onDescriptionChange: (description: string) => void;
    onVenueChange: (venue: string) => void;
    onCompanyChange: (selection: ValueItem[]) => void;
}

export const ReviewForm: FC<ReviewFormProps> = ({
    includeReview,
    includeDate,
    rating = 0,
    date,
    description,
    venue,
    company,
    companyOptions,
    venueOptions,
    starCount,
    isCompanyLoading = false,
    isCompanyError = false,
    companyError,
    onIncludeReviewChange,
    onIncludeDateChange,
    onRatingChange,
    onDateChange,
    onDescriptionChange,
    onVenueChange,
    onCompanyChange,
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
                <HorizontalCollapsiblePanel
                    collapsed={!includeDate}
                    direction="left"
                >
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
                </HorizontalCollapsiblePanel>
            </View>
            <ToggleInput
                label="Review"
                value={includeReview}
                onChange={onIncludeReviewChange}
            />
            <CollapsiblePanel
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
            </CollapsiblePanel>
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
            {isCompanyLoading && !companyOptions.length ? (
                <InputSkeleton label="Company" style={styles.input} />
            ) : (
                <SelectionPicker
                    label="Company"
                    selectionMode="multi"
                    selection={company}
                    items={companyOptions}
                    disabled={isCompanyError && !companyOptions.length}
                    onSelectionChange={onCompanyChange}
                    error={
                        isCompanyError && !companyOptions.length
                            ? getErrorSummary(companyError)
                            : undefined
                    }
                    style={styles.input}
                />
            )}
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
