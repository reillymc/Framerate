import { type FC, useState } from "react";
import { ScrollView } from "react-native";
import { Stack, useRouter } from "expo-router";
import { TextInput } from "@reillymc/react-native-components/forms";

import {
    HeaderCloseAction,
    HeaderDoneAction,
    ScreenLayout,
} from "@/components";
import { useSaveMovieCollection } from "@/modules/movieCollection";
import { defineStyles, useStyles } from "@/theme";

const NewMovieCollection: FC = () => {
    const router = useRouter();
    const { mutate: saveCollection } = useSaveMovieCollection();

    const styles = useStyles(createStyles);

    const [name, setName] = useState<string>();

    const handleSave = () => {
        const parsedName = name?.trim();
        if (!parsedName) return;

        saveCollection({ name: parsedName });
        router.back();
    };

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: "New Collection",
                        headerLeft: () => (
                            <HeaderCloseAction onClose={router.back} />
                        ),
                        headerRight: () => (
                            <HeaderDoneAction onDone={handleSave} />
                        ),
                    }}
                />
            }
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.container}
            >
                <TextInput
                    value={name}
                    placeholder="Name"
                    maxLength={60}
                    onChangeText={setName}
                />
            </ScrollView>
        </ScreenLayout>
    );
};

export default NewMovieCollection;

const createStyles = defineStyles(({ appTheme }) => ({
    container: {
        paddingHorizontal: appTheme.page.horizontal,
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom * 2,
    },
}));
