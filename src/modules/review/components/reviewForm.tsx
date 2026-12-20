import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import DateTimePicker from "@expo/ui/community/datetime-picker";
import Octicons from "@react-native-vector-icons/octicons/static";
import {
    ComboboxInput,
    RatingInput,
    SelectionInput,
    TextInput,
    ToggleInput,
    type ValueItem,
} from "@reillymc/react-native-components/forms";
import { CollapsiblePanel } from "@reillymc/react-native-components/layout";

import { Accordion } from "@/components";
import { type AppStylesContext, useAppTheme, useStyles } from "@/theme";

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
    const theme = useAppTheme();
    const styles = useStyles(createStyles);

    return (
        <>
            <View style={styles.dateRow}>
                <ToggleInput
                    label="Date"
                    value={includeDate}
                    iconSet={Octicons}
                    iconName="check-circle-fill"
                    onChange={onIncludeDateChange}
                />
                <CollapsiblePanel
                    collapsed={!includeDate}
                    style={{ width: "30%" }} // Workaround for odd element positioning of new date time picker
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
                        accentColor={theme.color.primary}
                    />
                </CollapsiblePanel>
            </View>
            <ToggleInput
                label="Review"
                value={includeReview}
                iconSet={Octicons}
                iconName="check-circle-fill"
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

const createStyles = ({
    appTheme: {
        spacing,
        color,
        border,
        legacyStyles: { toggleInput },
    },
}: AppStylesContext) => {
    return StyleSheet.create({
        dateRow: {
            marginBottom: spacing.medium,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            height: 34,
        },
        androidDatePicker: {
            backgroundColor: color.foreground,
            paddingVertical: spacing.tiny,
            paddingHorizontal: spacing.small,
            borderRadius: border.radius.regular,
        },
        input: {
            marginBottom: spacing.medium,
        },
        reviewInputContainer: {
            marginLeft:
                toggleInput.label.gap + toggleInput.indicator.size.regular,
            marginBottom: spacing.medium,
        },
        rating: {
            marginVertical: spacing.medium,
        },
    });
};
