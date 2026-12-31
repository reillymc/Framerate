import type { FC } from "react";
import { ScrollView } from "react-native";
import { Link } from "expo-router";
import { Tag } from "@reillymc/react-native-components/display";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { ErrorState, TagListSkeleton } from "@/components";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { MovieCollection } from "../models";

interface MovieCollectionsListProps {
    collections: MovieCollection[];
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onRetry: () => void;
}

export const MovieCollectionsList: FC<MovieCollectionsListProps> = ({
    collections,
    error,
    isError,
    isLoading,
    onRetry,
}) => {
    const styles = useStyles(createStyles);

    if (isLoading) {
        return <TagListSkeleton />;
    }

    if (isError && !collections?.length) {
        return (
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        );
    }

    if (!collections?.length) {
        return <EmptyState heading="No collections" />;
    }

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.collectionsList}
        >
            {collections.map(({ collectionId, name }) => (
                <Link
                    key={collectionId}
                    href={{
                        pathname: "/movies/collections/[collectionId]",
                        params: { collectionId },
                    }}
                    asChild
                >
                    <Link.Trigger>
                        <Tag label={name} tone="light" />
                    </Link.Trigger>
                    <Link.Preview />
                </Link>
            ))}
        </ScrollView>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    collectionsList: {
        paddingHorizontal: appTheme.page.horizontal,
        gap: palette.spacing.small,
    },
}));
