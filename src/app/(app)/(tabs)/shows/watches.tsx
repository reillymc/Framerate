import { type FC, useState } from "react";
import { Undefined } from "@reillymc/es-utils";
import type { ValueItem } from "@reillymc/react-native-components/forms";

import { ScreenLayout } from "@/components";
import { useCompany } from "@/modules/company";
import {
    AbsoluteRatingScale,
    createCompanyFilter,
    createRatingFilter,
    createVenueFilter,
    type ReviewFilter,
    ReviewList,
    ReviewListEmptyState,
    ReviewListHeader,
    ReviewListSummary,
    type ReviewOrder,
    type ReviewSort,
} from "@/modules/review";
import { ShowReviewLink, useShowsReviews } from "@/modules/showReview";
import { useCurrentUserConfig } from "@/modules/user";

const ShowReviewOrderOptions: ValueItem<ReviewOrder>[] = [
    { value: "date", label: "Review Date" },
    { value: "rating", label: "Review Rating" },
    { value: "mediaTitle", label: "Show Name" },
    { value: "mediaReleaseDate", label: "Show Air Date" },
];

const Reviews: FC = () => {
    const [atVenue, setAtVenue] = useState<string | undefined>(undefined);
    const [rating, setRating] = useState<number | undefined>(undefined);
    const [withCompany, setWithCompany] = useState<string | undefined>(
        undefined,
    );
    const [orderBy, setOrderBy] = useState<ReviewOrder>("date");
    const [sort, setSort] = useState<ReviewSort>("desc");

    const { configuration } = useCurrentUserConfig();
    const starCount = configuration.ratings.starCount;

    let ratingMax: number | undefined;
    if (rating !== undefined) {
        ratingMax = rating + AbsoluteRatingScale / starCount - 1;
    }
    if (rating === -1) ratingMax = -1;

    const {
        data: reviews,
        error,
        isError,
        isLoading,
        isRefetching,
        isFetchingNextPage,
        isFetchNextPageError,
        hasNextPage,
        isFetching,
        isPaused,
        refetch,
        fetchNextPage,
    } = useShowsReviews({
        atVenue,
        withCompany,
        ratingMax,
        ratingMin: rating,
        sort,
        orderBy,
    });

    const { data: company = [] } = useCompany();

    const reviewList = reviews?.pages?.flat().filter(Undefined);
    const selectedCompany = company.find(
        ({ companyId }) => companyId === withCompany,
    );
    const filters = [
        createRatingFilter({
            rating,
            starCount,
            onChange: setRating,
        }),
        createVenueFilter({
            venue: atVenue,
            venueOptions: configuration.venues.knownVenueNames,
            onChange: setAtVenue,
        }),
        createCompanyFilter({
            company: selectedCompany,
            companyOptions: company,
            onChange: setWithCompany,
        }),
    ].filter((filter): filter is ReviewFilter => filter !== undefined);

    return (
        <ScreenLayout
            options={{
                title: "My Watches",
                // biome-ignore lint/style/useNamingConvention: current expo naming convention
                unstable_headerRightItems: () => [
                    {
                        type: "menu" as const,
                        label: "Sort & Filter",
                        icon: {
                            type: "sfSymbol" as const,
                            name: "arrow.up.arrow.down" as const,
                        },
                        menu: {
                            title: "Sort by",
                            multiselectable: true,
                            items: [
                                {
                                    type: "action" as const,
                                    key: "date",
                                    label: "Review Date",
                                    state: orderBy === "date" ? "on" : "off",
                                    onPress: () => setOrderBy("date"),
                                },
                                {
                                    type: "action" as const,
                                    key: "rating",
                                    label: "Review Rating",
                                    state: orderBy === "rating" ? "on" : "off",
                                    onPress: () => setOrderBy("rating"),
                                },
                                {
                                    type: "action" as const,
                                    key: "mediaTitle",
                                    label: "Show Name",
                                    state:
                                        orderBy === "mediaTitle" ? "on" : "off",
                                    onPress: () => setOrderBy("mediaTitle"),
                                },
                                {
                                    type: "action" as const,
                                    key: "mediaReleaseDate",
                                    label: "Show Air Date",
                                    state:
                                        orderBy === "mediaReleaseDate"
                                            ? "on"
                                            : "off",
                                    onPress: () =>
                                        setOrderBy("mediaReleaseDate"),
                                },
                                {
                                    type: "submenu" as const,
                                    label: "",
                                    inline: true,
                                    items: [
                                        {
                                            type: "action" as const,
                                            key: "asc",
                                            label: "Ascending",
                                            state:
                                                sort === "asc" ? "on" : "off",
                                            onPress: () => setSort("asc"),
                                        },
                                        {
                                            type: "action" as const,
                                            key: "desc",
                                            label: "Descending",
                                            state:
                                                sort === "desc" ? "on" : "off",
                                            onPress: () => setSort("desc"),
                                        },
                                    ],
                                },
                            ],
                        },
                    },
                ],
            }}
        >
            <ReviewList
                reviews={reviewList}
                header={
                    <ReviewListHeader
                        filters={filters}
                        orderOptions={ShowReviewOrderOptions}
                        order={orderBy}
                        sort={sort}
                        onChangeOrder={setOrderBy}
                        onChangeSort={setSort}
                    />
                }
                empty={<ReviewListEmptyState filters={filters} />}
                footer={
                    <ReviewListSummary
                        count={reviewList?.length}
                        filters={filters}
                    />
                }
                isLoading={isLoading}
                isRefetching={isRefetching}
                isFetchingNextPage={isFetchingNextPage}
                isFetchNextPageError={isFetchNextPageError}
                hasNextPage={hasNextPage}
                isFetching={isFetching}
                isPaused={isPaused}
                isError={isError}
                error={error}
                onRefresh={refetch}
                onFetchNextPage={() => fetchNextPage()}
                renderItem={({ item }) => (
                    <ShowReviewLink review={item} starCount={starCount} />
                )}
            />
        </ScreenLayout>
    );
};

export default Reviews;
