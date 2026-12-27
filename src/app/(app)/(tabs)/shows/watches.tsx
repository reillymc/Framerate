import { type FC, useState } from "react";
import { Link, useRouter } from "expo-router";
import { Undefined } from "@reillymc/es-utils";

import { ScreenLayout } from "@/components";
import { MediaType } from "@/constants/mediaTypes";
import { useCompany } from "@/modules/company";
import {
    AbsoluteRatingScale,
    FilterableReviewList,
    type ReviewOrder,
    type ReviewSort,
    ReviewSummaryCard,
} from "@/modules/review";
import { useShowsReviews } from "@/modules/showReview";
import { useCurrentUserConfig } from "@/modules/user";

const Reviews: FC = () => {
    const [atVenue, setAtVenue] = useState<string | undefined>(undefined);
    const [rating, setRating] = useState<number | undefined>(undefined);
    const [withCompany, setWithCompany] = useState<string | undefined>(
        undefined,
    );
    const [orderBy, setOrderBy] = useState<ReviewOrder>("date");
    const [sort, setSort] = useState<ReviewSort>("desc");

    const router = useRouter();

    const { configuration } = useCurrentUserConfig();

    let ratingMax: number | undefined;
    if (rating !== undefined) {
        ratingMax =
            rating + AbsoluteRatingScale / configuration.ratings.starCount - 1;
    }
    if (rating === -1) ratingMax = -1;

    const {
        data: reviews,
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
                            type: "sfSymbol",
                            name: "arrow.up.arrow.down",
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
            <FilterableReviewList
                reviews={reviewList}
                venueOptions={configuration.venues.knownVenueNames}
                starCount={configuration.ratings.starCount}
                companyOptions={company}
                filters={{
                    company: selectedCompany,
                    rating,
                    venue: atVenue,
                    onChangeCompany: setWithCompany,
                    onChangeRating: setRating,
                    onChangeVenue: setAtVenue,
                }}
                order={orderBy}
                sort={sort}
                onChangeOrder={setOrderBy}
                mediaType={MediaType.Show}
                onChangeSort={setSort}
                onRefresh={refetch}
                onFetchNextPage={() => fetchNextPage()}
                renderItem={({ item }) => (
                    <Link
                        key={item.reviewId}
                        href={{
                            pathname: "/shows/[showId]",
                            params: { showId: item.show.id },
                        }}
                        asChild
                    >
                        <Link.Menu title={item.show.name}>
                            <Link.MenuAction
                                title="Open Watch"
                                onPress={() =>
                                    router.push({
                                        pathname: "/shows/watches/[reviewId]",
                                        params: { reviewId: item.reviewId },
                                    })
                                }
                                icon="book"
                            />
                        </Link.Menu>
                        <Link.Trigger>
                            <ReviewSummaryCard
                                review={item}
                                mediaTitle={item.show.name}
                                mediaPosterPath={item.show.posterPath}
                                mediaDate={item.show.firstAirDate}
                                starCount={configuration.ratings.starCount}
                            />
                        </Link.Trigger>
                        <Link.Preview />
                    </Link>
                )}
            />
        </ScreenLayout>
    );
};

export default Reviews;
