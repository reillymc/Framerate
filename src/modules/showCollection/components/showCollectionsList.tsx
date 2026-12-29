import type { FC } from "react";
import { Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Tag } from "@reillymc/react-native-components/display";
import { EmptyState } from "@reillymc/react-native-components/feedback";

import { ErrorState, TagListSkeleton } from "@/components";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { ShowCollection } from "../models";

interface ShowCollectionsListProps {
    collections: ShowCollection[];
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onRetry: () => void;
}

export const ShowCollectionsList: FC<ShowCollectionsListProps> = ({
    collections,
    error,
    isError,
    isLoading,
    onRetry,
}) => {
    const router = useRouter();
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
                <Pressable
                    key={collectionId}
                    onPress={() =>
                        router.navigate({
                            pathname: "/shows/collections/[collectionId]",
                            params: { collectionId },
                        })
                    }
                >
                    <Tag label={name} tone="light" />
                </Pressable>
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
