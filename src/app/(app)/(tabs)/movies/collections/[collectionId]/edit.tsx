import { type FC, useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { TextInput } from "@reillymc/react-native-components/forms";

import {
    ErrorState,
    HeaderCloseAction,
    HeaderDoneAction,
    InputSkeleton,
    PageEmptyState,
    PageSkeletonContainer,
    ScreenLayout,
} from "@/components";
import {
    useMovieCollection,
    useSaveMovieCollection,
} from "@/modules/movieCollection";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

const EditMovieCollection: FC = () => {
    const { collectionId } = useLocalSearchParams<{ collectionId: string }>();

    const router = useRouter();

    const {
        data: collection,
        error: collectionError,
        isError: isCollectionError,
        isLoading: isCollectionLoading,
        isPlaceholderData,
        refetch: refetchCollection,
    } = useMovieCollection(collectionId);
    const { mutate: saveCollection } = useSaveMovieCollection();

    const styles = useStyles(createStyles);

    const [name, setName] = useState<string>("");

    useEffect(() => {
        if (!collection) return;
        setName(collection.name);
    }, [collection]);

    const handleSave = () => {
        const parsedName = name?.trim();
        if (!(parsedName && collection) || isPlaceholderData) return;

        saveCollection({
            ...collection,
            collectionId,
            name: parsedName,
        });
        router.back();
    };

    return (
        <ScreenLayout
            options={{
                title: "Edit Collection",
                headerLeft: () => <HeaderCloseAction onClose={router.back} />,
                headerRight: () => (
                    <HeaderDoneAction
                        disabled={!collection || isPlaceholderData}
                        onDone={handleSave}
                    />
                ),
            }}
            isLoading={isCollectionLoading}
            loading={
                <PageSkeletonContainer contentContainerStyle={styles.container}>
                    <InputSkeleton />
                </PageSkeletonContainer>
            }
            isErrored={isCollectionError}
            errored={
                <ErrorState
                    message={getErrorSummary(collectionError)}
                    onRetry={() => void refetchCollection()}
                />
            }
            isEmpty={!collection}
            empty={<PageEmptyState heading="Collection not found" />}
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.container}
            >
                <TextInput
                    value={name}
                    disabled={isPlaceholderData}
                    placeholder="Name"
                    maxLength={60}
                    onChangeText={setName}
                />
            </ScrollView>
        </ScreenLayout>
    );
};

export default EditMovieCollection;

const createStyles = defineStyles(({ appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom * 2,
    },
}));
