import { View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";

import {
    DropdownButton,
    type WebDropdownItem,
    WebDropdownMenu,
} from "@/components/webDropdown";
import { MediaType } from "@/constants/mediaTypes";
import type { Company } from "@/modules/company";
import { defineStyles, useStyles } from "@/theme";

import { getRatingLabel } from "../helpers";
import type { ReviewOrder, ReviewSort } from "../models";

export interface FilterableReviewListHeaderProps {
    mediaType: MediaType;
    company: Company | undefined;
    companyOptions: Company[];
    order: ReviewOrder;
    rating: number | undefined;
    sort: ReviewSort;
    starCount: number;
    starValueList: number[];
    venue: string | undefined;
    venueOptions: string[];
    onChangeCompany: (companyId: string | undefined) => void;
    onChangeOrder: (order: ReviewOrder) => void;
    onChangeRating: (rating: number | undefined) => void;
    onChangeSort: (sort: ReviewSort) => void;
    onChangeVenue: (venue: string | undefined) => void;
}

export const FilterableReviewListHeader = ({
    mediaType,
    company,
    companyOptions,
    order,
    rating,
    sort,
    starCount,
    starValueList,
    venue,
    venueOptions,
    onChangeCompany,
    onChangeOrder,
    onChangeRating,
    onChangeSort,
    onChangeVenue,
}: FilterableReviewListHeaderProps) => {
    const styles = useStyles(createStyles);

    const SortOptions: { value: ReviewSort; label: string }[] = [
        { value: "asc", label: "Ascending" },
        { value: "desc", label: "Descending" },
    ];

    const OrderOptions: { value: ReviewOrder; label: string }[] = [
        { value: "date", label: "Review Date" },
        { value: "rating", label: "Review Rating" },
        {
            value: "mediaTitle",
            label: mediaType === MediaType.Movie ? "Movie Title" : "Show Title",
        },
        {
            value: "mediaReleaseDate",
            label:
                mediaType === MediaType.Movie
                    ? "Movie Release Date"
                    : "Show Air Date",
        },
    ];

    const ratingLabel =
        rating === undefined
            ? "All Ratings"
            : getRatingLabel(rating, starCount);
    const venueLabel = venue ?? "All Venues";
    const companyLabel = company
        ? `${company.firstName} ${company.lastName}`
        : "All Company";

    const ratingItems: WebDropdownItem[] = [
        ...starValueList.map((value) => ({
            key: String(value),
            label: getRatingLabel(value, starCount),
            selected: rating === value,
            onSelect: () =>
                onChangeRating(rating === value ? undefined : value),
        })),
        {
            key: "-1",
            label: "No Rating",
            selected: rating === -1,
            onSelect: () => onChangeRating(rating === -1 ? undefined : -1),
        },
    ];

    const venueItems: WebDropdownItem[] = [...venueOptions]
        .sort((a, b) => a.localeCompare(b))
        .map((value) => ({
            key: value,
            label: value,
            selected: venue === value,
            onSelect: () => onChangeVenue(venue === value ? undefined : value),
        }));

    const companyItems: WebDropdownItem[] = [...companyOptions]
        .sort((a, b) => a.firstName.localeCompare(b.firstName))
        .map(({ companyId, firstName, lastName }) => ({
            key: companyId,
            label: `${firstName} ${lastName}`,
            selected: company?.companyId === companyId,
            onSelect: () =>
                onChangeCompany(
                    company?.companyId === companyId ? undefined : companyId,
                ),
        }));

    const sortItems: WebDropdownItem[] = [
        ...OrderOptions.map(({ value, label }) => ({
            key: `order-${value}`,
            label,
            selected: order === value,
            onSelect: () => onChangeOrder(value),
        })),
        { key: "separator", type: "separator" },
        ...SortOptions.map(({ value, label }) => ({
            key: `sort-${value}`,
            label,
            selected: sort === value,
            onSelect: () => onChangeSort(value),
        })),
    ];

    return (
        <View
            style={[
                styles.pageElement,
                styles.filterList,
                styles.webListHeader,
            ]}
        >
            <View style={styles.webFilterButtons}>
                <WebDropdownMenu
                    accessibilityLabel={`Rating filter: ${ratingLabel}`}
                    trigger={<DropdownButton label={ratingLabel} />}
                    items={ratingItems}
                />
                {!!venueOptions.length && (
                    <WebDropdownMenu
                        accessibilityLabel={`Venue filter: ${venueLabel}`}
                        trigger={<DropdownButton label={venueLabel} />}
                        items={venueItems}
                    />
                )}
                {!!companyOptions.length && (
                    <WebDropdownMenu
                        accessibilityLabel={`Company filter: ${companyLabel}`}
                        trigger={<DropdownButton label={companyLabel} />}
                        items={companyItems}
                    />
                )}
            </View>
            <WebDropdownMenu
                accessibilityLabel="Sort and order reviews"
                trigger={
                    <IconAction
                        iconSet={Octicons}
                        iconName="arrow-switch"
                        style={[styles.sortIcon, styles.sortTrigger]}
                    />
                }
                items={sortItems}
            />
        </View>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    pageElement: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    filterList: {
        paddingBottom: palette.spacing.medium,
        gap: palette.spacing.small,
    },
    webListHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    webFilterButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: palette.spacing.small,
    },
    sortIcon: {
        transform: [{ rotateZ: "90deg" }],
    },
    sortTrigger: {
        borderRadius: palette.border.radius.regular,
        padding: palette.spacing.medium + palette.spacing.tiny,
    },
}));
