import type { FC } from "react";
import { FlatList } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";
import { Text } from "@reillymc/react-native-components/typography";

import type { RecentSearch } from "@/hooks";
import { defineStyles, useStyles } from "@/theme";

type RecentSearchListProps = {
    recentSearches: RecentSearch[];
    onDeleteSearchItem: (index: number) => void;
    onPressSearchItem: (searchItem: RecentSearch) => void;
};

export const RecentSearchList: FC<RecentSearchListProps> = ({
    recentSearches,
    onDeleteSearchItem,
    onPressSearchItem,
}) => {
    const styles = useStyles(createStyles);

    return (
        <FlatList
            data={recentSearches}
            contentContainerStyle={styles.searchList}
            keyboardDismissMode="on-drag"
            keyExtractor={(item) => item.searchValue}
            contentInsetAdjustmentBehavior="always"
            keyboardShouldPersistTaps="handled"
            renderItem={({ item, index }) => (
                <ListItem
                    corners="square"
                    onPress={() => onPressSearchItem(item)}
                    heading={<Text>{item.searchValue}</Text>}
                    style={styles.searchSuggestion}
                    actions={[
                        <SwipeAction
                            label="Delete"
                            iconSet={Octicons}
                            key="delete"
                            variant="destructive"
                            iconName="x"
                            onPress={() => onDeleteSearchItem(index)}
                        />,
                    ]}
                />
            )}
        />
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    searchList: {
        paddingTop: palette.spacing.small,
        paddingBottom: appTheme.page.bottom,
    },
    searchSuggestion: {
        backgroundColor: palette.color.background,
    },
}));
