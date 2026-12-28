import type { Company } from "@/modules/company";

import { AbsoluteRatingScale, type ReviewFilter } from "../models";
import { getRatingLabel } from "./ratingConverter";

const StarValues = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0];

interface RatingFilterOptions {
    rating: number | undefined;
    starCount: number;
    onChange: (rating: number | undefined) => void;
}

export const createRatingFilter = ({
    rating,
    starCount,
    onChange,
}: RatingFilterOptions): ReviewFilter => {
    const label =
        rating === undefined
            ? "All Ratings"
            : getRatingLabel(rating, starCount);

    return {
        key: "rating",
        label,
        accessibilityLabel: `Rating filter: ${label}`,
        summaryLabel:
            rating === undefined
                ? undefined
                : rating === -1
                  ? "unrated"
                  : `rated ${getRatingLabel(rating, starCount).toLowerCase()}`,
        options: [
            ...StarValues.filter(
                (value) => value % (AbsoluteRatingScale / starCount) === 0,
            ).map((value) => ({
                key: `rating-${value}`,
                label: getRatingLabel(value, starCount),
                selected: rating === value,
                onPress: () => onChange(rating === value ? undefined : value),
            })),
            {
                key: "rating-no",
                label: "No Rating",
                selected: rating === -1,
                onPress: () => onChange(rating === -1 ? undefined : -1),
            },
        ],
    };
};

interface VenueFilterOptions {
    venue: string | undefined;
    venueOptions: string[];
    onChange: (venue: string | undefined) => void;
}

export const createVenueFilter = ({
    venue,
    venueOptions,
    onChange,
}: VenueFilterOptions): ReviewFilter | undefined => {
    if (!venueOptions.length) return undefined;

    return {
        key: "venue",
        label: venue ?? "All Venues",
        accessibilityLabel: `Venue filter: ${venue ?? "All Venues"}`,
        summaryLabel: venue ? `at ${venue}` : undefined,
        options: [...venueOptions]
            .sort((a, b) => a.localeCompare(b))
            .map((name) => ({
                key: `venue-${name}`,
                label: name,
                selected: venue === name,
                onPress: () => onChange(venue === name ? undefined : name),
            })),
    };
};

interface CompanyFilterOptions {
    company: Company | undefined;
    companyOptions: Company[];
    onChange: (companyId: string | undefined) => void;
}

export const createCompanyFilter = ({
    company,
    companyOptions,
    onChange,
}: CompanyFilterOptions): ReviewFilter | undefined => {
    if (!companyOptions.length) return undefined;

    const label = company
        ? `${company.firstName} ${company.lastName}`
        : "All Company";

    return {
        key: "company",
        label,
        accessibilityLabel: `Company filter: ${label}`,
        summaryLabel: company
            ? `with ${company.firstName} ${company.lastName}`
            : undefined,
        options: [...companyOptions]
            .sort((a, b) => a.firstName.localeCompare(b.firstName))
            .map(({ companyId, firstName, lastName }) => ({
                key: `company-${companyId}`,
                label: `${firstName} ${lastName}`,
                selected: company?.companyId === companyId,
                onPress: () =>
                    onChange(
                        company?.companyId === companyId
                            ? undefined
                            : companyId,
                    ),
            })),
    };
};
