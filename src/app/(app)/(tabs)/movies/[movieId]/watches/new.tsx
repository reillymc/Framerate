import { type FC, useMemo, useState } from "react";
import { ScrollView } from "react-native";
import { Redirect, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ToggleInput } from "@reillymc/react-native-components/forms";

import { HeaderCloseAction, HeaderDoneAction } from "@/components";
import { formatForSave } from "@/helpers/dateHelper";
import { useSelectionModal } from "@/hooks";
import { useCompany } from "@/modules/company";
import { useMovie } from "@/modules/movie";
import { useSaveMovieReview } from "@/modules/movieReview";
import {
    useDeleteMovieWatchlistEntry,
    useMovieWatchlistEntry,
} from "@/modules/movieWatchlist";
import { ReviewForm } from "@/modules/review";
import { useCurrentUserConfig } from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

const NewMovieWatch: FC = () => {
    const { movieId: movieIdParam } = useLocalSearchParams<{
        movieId: string;
    }>();

    const parsedMovieId = movieIdParam
        ? Number.parseInt(movieIdParam, 10)
        : Number.NaN;
    const movieId =
        Number.isSafeInteger(parsedMovieId) && parsedMovieId > 0
            ? parsedMovieId
            : undefined;

    const router = useRouter();
    const { configuration } = useCurrentUserConfig();

    const { data: movie } = useMovie(movieId);
    const { data: company = [] } = useCompany();
    const { data: watchlistEntry } = useMovieWatchlistEntry(movieId);
    const { mutate: saveReview } = useSaveMovieReview();
    const { mutate: deleteEntry } = useDeleteMovieWatchlistEntry();

    const styles = useStyles(createStyles);

    const [includeDate, setIncludeDate] = useState(true);
    const [includeReview, setIncludeReview] = useState(true);
    const [clearWatchlistEntry, setClearWatchlistEntry] = useState(true);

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
        if (!movieId) return;

        saveReview({
            date: includeDate ? formatForSave(date) : undefined,
            movieId,
            venue: venue?.trim() || undefined,
            rating: includeReview ? rating || undefined : undefined,
            description: includeReview
                ? description?.trim() || undefined
                : undefined,
            company: selectedCompany.map(({ value }) => ({ companyId: value })),
        });

        if (watchlistEntry && clearWatchlistEntry) {
            deleteEntry({ movieId });
        }
        router.back();
    };

    if (!movieId) {
        return <Redirect href="/movies" />;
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
                {!!watchlistEntry && (
                    <ToggleInput
                        label="Mark as watched"
                        value={clearWatchlistEntry}
                        onChange={setClearWatchlistEntry}
                        help={`${movie?.title} is currently in your watchlist. ${
                            clearWatchlistEntry
                                ? "It will be removed when this review is created."
                                : "It will remain there after this review is created."
                        }`}
                    />
                )}
            </ScrollView>
        </>
    );
};

export default NewMovieWatch;

const createStyles = defineStyles(({ appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom * 2,
    },
}));
