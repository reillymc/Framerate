import { type FC, useMemo, useState } from "react";
import { ScrollView } from "react-native";
import { Redirect, Stack, useLocalSearchParams, useRouter } from "expo-router";

import { HeaderCloseAction, HeaderDoneAction } from "@/components";
import { formatForSave } from "@/helpers/dateHelper";
import { useSelectionModal } from "@/hooks";
import { useCompany } from "@/modules/company";
import { ReviewForm } from "@/modules/review";
import { useSaveSeasonReview } from "@/modules/seasonReview";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const NewSeasonWatch: FC = () => {
    const { showId: showIdParam, seasonNumber: seasonNumberParam } =
        useLocalSearchParams<{
            showId: string;
            seasonNumber: string;
        }>();

    const parsedShowId = showIdParam
        ? Number.parseInt(showIdParam, 10)
        : Number.NaN;
    const showId =
        Number.isSafeInteger(parsedShowId) && parsedShowId > 0
            ? parsedShowId
            : undefined;
    const parsedSeasonNumber = seasonNumberParam
        ? Number.parseInt(seasonNumberParam, 10)
        : Number.NaN;
    const seasonNumber =
        Number.isSafeInteger(parsedSeasonNumber) && parsedSeasonNumber > 0
            ? parsedSeasonNumber
            : undefined;

    const router = useRouter();
    const { configuration } = useCurrentUserConfig();

    const { data: company = [] } = useCompany();
    const { mutate: saveReview } = useSaveSeasonReview();

    const styles = useStyles(createStyles);

    const [includeDate, setIncludeDate] = useState(true);
    const [includeReview, setIncludeReview] = useState(true);

    const [date, setDate] = useState(new Date());
    const [rating, setRating] = useState<number>();
    const [description, setDescription] = useState<string>();
    const [venue, setVenue] = useState<string>();

    const companyItems = useMemo(
        () =>
            company.map(({ companyId, firstName, lastName }) => ({
                value: companyId,
                label: `${firstName} ${lastName}`,
            })),
        [company],
    );

    const { selectedItems: selectedCompany, openSelectionModal } =
        useSelectionModal({
            key: "company",
            selectionMode: "multi",
            label: "Company",
            items: companyItems,
        });

    const handleSave = () => {
        if (showId === undefined || seasonNumber === undefined) return;

        saveReview({
            date: includeDate ? formatForSave(date) : undefined,
            showId,
            seasonNumber,
            venue: venue?.trim() || undefined,
            rating: includeReview ? rating || undefined : undefined,
            description: includeReview
                ? description?.trim() || undefined
                : undefined,
            company: selectedCompany.map(({ value }) => ({ companyId: value })),
        });

        router.back();
    };

    if (showId === undefined) {
        return <Redirect href="/shows" />;
    }

    if (seasonNumber === undefined) {
        return (
            <Redirect
                href={{ pathname: "/shows/[showId]", params: { showId } }}
            />
        );
    }

    return (
        <>
            <Stack.Screen
                options={{
                    title: "Add Watch",
                    headerLeft: () => (
                        <HeaderCloseAction onClose={router.back} />
                    ),
                    headerRight: () => <HeaderDoneAction onDone={handleSave} />,
                }}
            />
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.container}
            >
                <ReviewForm
                    rating={rating}
                    includeReview={includeReview}
                    includeDate={includeDate}
                    date={date}
                    company={selectedCompany}
                    description={description}
                    venue={venue}
                    starCount={configuration.ratings.starCount}
                    venueOptions={configuration.venues.knownVenueNames}
                    onRatingChange={setRating}
                    onIncludeDateChange={setIncludeDate}
                    onIncludeReviewChange={setIncludeReview}
                    onDateChange={setDate}
                    onDescriptionChange={setDescription}
                    onCompanyPress={openSelectionModal}
                    onVenueChange={setVenue}
                />
            </ScrollView>
        </>
    );
};

export default NewSeasonWatch;

const createStyles = defineStyles(({ appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom * 2,
    },
}));
