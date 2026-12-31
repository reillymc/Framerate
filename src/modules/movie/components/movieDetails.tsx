import type { FC } from "react";
import { View } from "react-native";
import { Link } from "expo-router";
import { Text } from "@reillymc/react-native-components/typography";

import { Poster, PosterSkeleton, TextSkeleton } from "@/components";
import { usePosterDimensions } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

import type { Movie } from "../models";

interface MovieDetailsProps {
    isLoading: boolean;
    movie: Movie | undefined;
}

export const MovieDetails: FC<MovieDetailsProps> = ({ isLoading, movie }) => {
    const heroPoster = usePosterDimensions({ size: "small" });
    const styles = useStyles(createStyles, {
        posterWidth: heroPoster.interval,
        posterHeight: heroPoster.height,
    });

    const releaseDate = movie?.releaseDate
        ? new Date(movie.releaseDate).toLocaleString("default", {
              year: "numeric",
              month: "long",
              day: "numeric",
          })
        : undefined;

    const director = movie?.credits?.crew
        .filter((crew) => crew.job === "Director")
        .map((crew) => crew.name)
        .join(", ");

    const screenwriter = movie?.credits?.crew
        .filter((crew) => crew.job === "Screenplay")
        .map((crew) => crew.name)
        .join(", ");

    return (
        <>
            {isLoading && !movie?.posterPath ? (
                <PosterSkeleton
                    style={styles.floatingPoster}
                    size="small"
                    removeMargin
                />
            ) : (
                <Link.AppleZoomTarget>
                    <Poster
                        style={styles.floatingPoster}
                        size="small"
                        removeMargin
                        imageUri={movie?.posterPath}
                    />
                </Link.AppleZoomTarget>
            )}
            <View style={styles.floatingTagline}>
                {isLoading && !movie?.tagline ? (
                    <View style={styles.taglineSkeleton}>
                        <TextSkeleton variant="heading" width="90%" />
                        <TextSkeleton variant="heading" width="65%" />
                    </View>
                ) : (
                    <Text variant="heading" numberOfLines={3}>
                        {movie?.tagline}
                    </Text>
                )}
            </View>
            <View style={styles.detailContent}>
                {isLoading && !movie?.overview ? (
                    <View style={styles.descriptionSkeleton}>
                        <TextSkeleton variant="body" width="100%" />
                        <TextSkeleton variant="body" width="96%" />
                        <TextSkeleton variant="body" width="88%" />
                        <TextSkeleton variant="body" width="60%" />
                    </View>
                ) : (
                    <Text variant="body">{movie?.overview}</Text>
                )}
                {director ? (
                    <Text
                        variant="body"
                        style={[styles.section, styles.emphasis]}
                    >
                        {`Directed by: ${director}`}
                    </Text>
                ) : (
                    isLoading && (
                        <TextSkeleton
                            variant="body"
                            width="60%"
                            style={styles.section}
                        />
                    )
                )}
                {screenwriter ? (
                    <Text
                        variant="body"
                        style={[styles.section, styles.emphasis]}
                    >
                        {`Screenplay by: ${screenwriter}`}
                    </Text>
                ) : (
                    isLoading && (
                        <TextSkeleton
                            variant="body"
                            width="50%"
                            style={styles.section}
                        />
                    )
                )}

                {releaseDate ? (
                    <Text
                        variant="body"
                        style={[styles.section, styles.emphasis]}
                    >
                        {`Release Date: ${releaseDate}`}
                    </Text>
                ) : (
                    isLoading && (
                        <TextSkeleton
                            variant="body"
                            width="45%"
                            style={styles.section}
                        />
                    )
                )}
            </View>
        </>
    );
};

const createStyles = defineStyles(
    (
        { palette, appTheme, systems },
        {
            posterWidth,
            posterHeight,
        }: {
            posterWidth: number;
            posterHeight: number;
        },
    ) => ({
        floatingPoster: {
            position: "absolute",
            top: -(posterHeight / (7 / 4)),
            left: appTheme.page.horizontal + palette.spacing.small,
            backgroundColor: palette.color.surface,
            shadowColor: systems.shadow.color,
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.5,
            shadowRadius: 5,
        },
        floatingTagline: {
            left:
                appTheme.page.horizontal + posterWidth + palette.spacing.medium,
            top: -palette.spacing.small,
            width: "60%",
            height: 70,
            justifyContent: "center",
        },
        taglineSkeleton: {
            gap: palette.spacing.small,
        },
        detailContent: {
            paddingHorizontal: appTheme.page.horizontal,
        },
        descriptionSkeleton: {
            gap: palette.spacing.small,
        },
        section: {
            marginTop: palette.spacing.large,
        },
        emphasis: {
            fontWeight: "600",
        },
    }),
);
