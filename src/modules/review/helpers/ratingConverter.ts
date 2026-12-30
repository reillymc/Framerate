import { AbsoluteRatingScale } from "../models";

export const ratingToStars = (rating: number, starCount: number): number => {
    "worklet";
    return (rating / AbsoluteRatingScale) * starCount;
};

export const hasRating = (rating: number | undefined): rating is number =>
    rating !== undefined && rating >= 0;

export const getRatingLabel = (
    rating: number | undefined,
    starCount: number,
    fallback = "No Rating",
) =>
    hasRating(rating)
        ? `${ratingToStars(rating, starCount)} Star${rating === AbsoluteRatingScale / starCount ? "" : "s"}`
        : fallback;
