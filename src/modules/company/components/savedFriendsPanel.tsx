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
    ErrorState,
    ListDualEntry,
    ListItemSkeleton,
} from "@/components";
import { getErrorSummary } from "@/services/errors";
import { defineStyles, useStyles } from "@/theme";

import type { Company } from "../models";

interface SavedFriendsPanelProps {
    company: Company[];
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onAdd: (firstName: string, lastName: string) => void;
    onDelete: (companyId: string) => void;
    onRetry: () => void;
}

export const SavedFriendsPanel: FC<SavedFriendsPanelProps> = ({
    company,
    error,
    isError,
    isLoading,
    onAdd,
    onDelete,
    onRetry,
}) => {
    const palette = usePalette();
    const styles = useStyles(createStyles);
    const [collapsed, setCollapsed] = useState(true);

    return (
        <CollapsiblePanel
            header={
                <CollapsiblePanelHeader
                    title="Saved Friends"
                    collapsed={collapsed}
                    onPress={() => setCollapsed((current) => !current)}
                />
            }
            collapsed={collapsed}
        >
            <View style={styles.listGroup}>
                <ContentStateView
                    isLoading={isLoading && !company.length}
                    isErrored={isError}
                    isEmpty={!company.length}
                    loading={["friend-1", "friend-2", "friend-3"].map((key) => (
                        <ListItemSkeleton
                            key={key}
                            corners="square"
                            color={palette.color.mutedForeground}
                            style={styles.skeletonRow}
                        />
                    ))}
                    errored={
                        <ErrorState
                            variant="inline"
                            message={getErrorSummary(error)}
                            onRetry={onRetry}
                        />
                    }
                    empty={
                        <EmptyState
                            heading="No saved friends"
                            description="Add a friend below"
                            style={styles.emptyState}
                        />
                    }
                >
                    {company.map(({ companyId, firstName, lastName }) => (
                        <ContextMenu
                            key={companyId}
                            tabIndex={0}
                            trigger={
                                <ListItem
                                    heading={
                                        <Text>{`${firstName} ${lastName}`}</Text>
                                    }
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
                                            onPress={() => onDelete(companyId)}
                                        />,
                                    ]}
                                />
                            }
                        >
                            <ContextMenuItem
                                label="Delete"
                                onPress={() => onDelete(companyId)}
                            />
                        </ContextMenu>
                    ))}
                </ContentStateView>
            </View>
            <View style={styles.inputGroup}>
                <ListDualEntry
                    actionAccessibilityLabel="Add friend"
                    firstPlaceholder="First name"
                    secondPlaceholder="Last name"
                    onAdd={onAdd}
                    maxLength={40}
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
