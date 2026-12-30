import { type FC, useState } from "react";
import { ScrollView } from "react-native";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import type { ValueItem } from "@reillymc/react-native-components/forms";

import {
    HeaderCloseAction,
    HeaderDoneAction,
    ScreenLayout,
} from "@/components";
import { formatForSave } from "@/helpers/dateHelper";
import { useCompany } from "@/modules/company";
import { useMovie } from "@/modules/movie";
import { useSaveMovieReview } from "@/modules/movieReview";
import {
    useDeleteMovieWatchlistEntry,
    useMovieWatchlistEntry,
} from "@/modules/movieWatchlist";
import { ReviewForm, WatchlistEntryToggle } from "@/modules/review";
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
    const {
        data: company = [],
        error: companyError,
        isError: isCompanyError,
        isLoading: isCompanyLoading,
    } = useCompany();
    const {
        data: watchlistEntry,
        error: watchlistEntryError,
        isError: isWatchlistEntryError,
        isLoading: isWatchlistEntryLoading,
        refetch: refetchWatchlistEntry,
    } = useMovieWatchlistEntry(movieId);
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

    const companyItems = company.map(({ companyId, firstName, lastName }) => ({
        value: companyId,
        label: `${firstName} ${lastName}`,
    }));

    const [selectedCompany, setSelectedCompany] = useState<ValueItem[]>([]);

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
        <ScreenLayout
            options={{
                title: "Add Watch",
                headerLeft: () => <HeaderCloseAction onClose={router.back} />,
                headerRight: () => <HeaderDoneAction onDone={handleSave} />,
            }}
        >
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
                    companyOptions={companyItems}
                    description={description}
                    venue={venue}
                    starCount={configuration.ratings.starCount}
                    venueOptions={configuration.venues.knownVenueNames}
                    isCompanyLoading={isCompanyLoading}
                    isCompanyError={isCompanyError}
                    companyError={companyError}
                    onRatingChange={setRating}
                    onIncludeDateChange={setIncludeDate}
                    onIncludeReviewChange={setIncludeReview}
                    onDateChange={setDate}
                    onDescriptionChange={setDescription}
                    onCompanyChange={setSelectedCompany}
                    onVenueChange={setVenue}
                />
                <WatchlistEntryToggle
                    hasEntry={!!watchlistEntry}
                    isLoading={isWatchlistEntryLoading}
                    isError={isWatchlistEntryError}
                    error={watchlistEntryError}
                    mediaTitle={movie?.title ?? "This movie"}
                    value={clearWatchlistEntry}
                    onChange={setClearWatchlistEntry}
                    onRetry={() => void refetchWatchlistEntry()}
                />
            </ScrollView>
        </ScreenLayout>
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
