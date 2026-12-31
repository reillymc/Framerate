import { type FC, useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Undefined } from "@reillymc/es-utils";
import type { ValueItem } from "@reillymc/react-native-components/forms";

import {
    ErrorState,
    HeaderCloseAction,
    HeaderDoneAction,
    PageEmptyState,
    ScreenLayout,
} from "@/components";
import { formatForSave } from "@/helpers/dateHelper";
import { useCompany } from "@/modules/company";
import { ReviewForm, ReviewFormSkeleton } from "@/modules/review";
import { useSaveSeasonReview, useSeasonReview } from "@/modules/seasonReview";
import { useCurrentUserConfig } from "@/modules/user";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const EditSeasonWatch: FC = () => {
    const { reviewId } = useLocalSearchParams<{ reviewId: string }>();

    const router = useRouter();
    const { configuration } = useCurrentUserConfig();

    const {
        data: review,
        error: reviewError,
        isError: isReviewError,
        isLoading: isReviewLoading,
        isPlaceholderData,
        refetch: refetchReview,
    } = useSeasonReview(reviewId);
    const {
        data: company = [],
        error: companyError,
        isError: isCompanyError,
        isLoading: isCompanyLoading,
    } = useCompany();
    const { mutate: saveReview } = useSaveSeasonReview();

    const styles = useStyles(createStyles);

    const [includeDate, setIncludeDate] = useState(true);
    const [includeReview, setIncludeReview] = useState(true);

    const [date, setDate] = useState(new Date());
    const [rating, setRating] = useState<number>();
    const [description, setDescription] = useState<string>();
    const [venue, setVenue] = useState<string>();
    const [selectedCompany, setSelectedCompany] = useState<ValueItem[]>([]);

    const companyItems = company.map(({ companyId, firstName, lastName }) => ({
        value: companyId,
        label: `${firstName} ${lastName}`,
    }));

    useEffect(() => {
        if (!review) return;
        setDate(review.date ? new Date(review.date) : new Date());
        setRating(review.rating);
        setDescription(review.description);
        setIncludeDate(!!review.date);
        setIncludeReview(!!review.rating || !!review.description);
        setVenue(review.venue);
        setSelectedCompany(
            review.company
                ?.map(({ companyId, firstName, lastName }) => ({
                    value: companyId,
                    label: `${firstName} ${lastName}`,
                }))
                .filter(Undefined) ?? [],
        );
    }, [review]);

    const handleSave = () => {
        const showId = review?.season.showId;
        const seasonNumber = review?.season.seasonNumber;

        if (
            isPlaceholderData ||
            showId === undefined ||
            seasonNumber === undefined
        )
            return;

        saveReview({
            ...review,
            reviewId,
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

    return (
        <ScreenLayout
            options={{
                title: "Edit Watch",
                headerLeft: () => <HeaderCloseAction onClose={router.back} />,
                headerRight: () => (
                    <HeaderDoneAction
                        disabled={!review || isPlaceholderData}
                        onDone={handleSave}
                    />
                ),
            }}
            isLoading={isReviewLoading}
            loading={<ReviewFormSkeleton />}
            isErrored={isReviewError}
            errored={
                <ErrorState
                    message={getErrorSummary(reviewError)}
                    onRetry={() => void refetchReview()}
                />
            }
            isEmpty={!review}
            empty={<PageEmptyState heading="Watch not found" />}
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.container}
            >
                <ReviewForm
                    disabled={isPlaceholderData}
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
            </ScrollView>
        </ScreenLayout>
    );
};

export default EditSeasonWatch;

const createStyles = defineStyles(({ appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom * 2,
    },
}));
