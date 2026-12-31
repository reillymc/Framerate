import { type FC, useState } from "react";
import { View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";
import { EmptyState } from "@reillymc/react-native-components/feedback";
import { CollapsiblePanel } from "@reillymc/react-native-components/layout";
import {
    ContextMenu,
    ContextMenuItem,
} from "@reillymc/react-native-components/overlays";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import {
    CollapsiblePanelHeader,
    ContentStateView,
    ListEntry,
    ListItemSkeleton,
} from "@/components";
import { defineStyles, useStyles } from "@/theme";

interface KnownVenuesPanelProps {
    isLoading?: boolean;
    venues: string[];
    onAdd: (venue: string) => void;
    onRemove: (venue: string) => void;
}

export const KnownVenuesPanel: FC<KnownVenuesPanelProps> = ({
    isLoading = false,
    venues,
    onAdd,
    onRemove,
}) => {
    const palette = usePalette();
    const styles = useStyles(createStyles);
    const [collapsed, setCollapsed] = useState(true);

    return (
        <CollapsiblePanel
            header={
                <CollapsiblePanelHeader
                    title="Known Venues"
                    collapsed={collapsed}
                    onPress={() => setCollapsed((current) => !current)}
                />
            }
            collapsed={collapsed}
        >
            <View style={styles.listGroup}>
                <ContentStateView
                    isLoading={isLoading && !venues.length}
                    isEmpty={!venues.length}
                    loading={["venue-1", "venue-2", "venue-3"].map((key) => (
                        <ListItemSkeleton
                            key={key}
                            corners="square"
                            color={palette.color.mutedForeground}
                            style={styles.skeletonRow}
                        />
                    ))}
                    empty={
                        <EmptyState
                            heading="No known venues"
                            description="Add a venue below"
                            style={styles.emptyState}
                        />
                    }
                >
                    {venues.map((venue) => (
                        <ContextMenu
                            key={venue}
                            tabIndex={0}
                            trigger={
                                <ListItem
                                    heading={<Text>{venue}</Text>}
                                    corners="square"
                                    theme={{
                                        surface: {
                                            backgroundColor:
                                                palette.color.inset,
                                        },
                                    }}
                                    actions={[
                                        <SwipeAction
                                            label="Delete"
                                            iconSet={Octicons}
                                            key="delete"
                                            iconName="dash"
                                            variant="destructive"
                                            onPress={() => onRemove(venue)}
                                        />,
                                    ]}
                                />
                            }
                        >
                            <ContextMenuItem
                                label="Delete"
                                onPress={() => onRemove(venue)}
                            />
                        </ContextMenu>
                    ))}
                </ContentStateView>
            </View>
            <View style={styles.inputGroup}>
                <ListEntry
                    actionAccessibilityLabel="Add venue"
                    onAdd={onAdd}
                    placeholder="Add venue"
                    maxLength={80}
                />
            </View>
        </CollapsiblePanel>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    listGroup: {
        backgroundColor: palette.color.inset,
        borderTopLeftRadius: palette.border.radius.loose,
        borderTopRightRadius: palette.border.radius.loose,
        overflow: "hidden",
    },
    skeletonRow: {
        backgroundColor: "transparent",
    },
    emptyState: {
        alignSelf: "stretch",
        padding: palette.spacing.large,
    },
    inputGroup: {
        backgroundColor: palette.color.inset,
        borderBottomLeftRadius: palette.border.radius.loose,
        borderBottomRightRadius: palette.border.radius.loose,
    },
}));
