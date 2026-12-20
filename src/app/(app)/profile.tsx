import { type FC, useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, View } from "react-native";
import { Stack, useRouter } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Action, SwipeAction } from "@reillymc/react-native-components/actions";
import { ListItem } from "@reillymc/react-native-components/display";
import { TextInput } from "@reillymc/react-native-components/forms";
import { Icon } from "@reillymc/react-native-components/icons";
import { ContextMenu } from "@reillymc/react-native-components/overlays";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";
import { useQueryClient } from "@tanstack/react-query";

import {
    CollapsiblePanel,
    HeaderCloseAction,
    ListDualEntry,
    ListEntry,
    ScreenLayout,
    Section,
    SectionContent,
    SegmentedControl,
} from "@/components";
import { useHealth } from "@/hooks";
import { useSession } from "@/modules/auth";
import {
    useCompany,
    useDeleteCompany,
    useSaveCompany,
} from "@/modules/company";
import {
    MergeConfiguration,
    useCurrentUserConfig,
    useDeleteUser,
    useSaveUser,
    useUser,
} from "@/modules/user";
import { defineStyles, useStyles } from "@/theme";

import { expo } from "../../../app.json" with { type: "json" };

const Profile: FC = () => {
    const router = useRouter();
    const styles = useStyles(createStyles);
    const palette = usePalette();
    const { signOut } = useSession();

    const queryClient = useQueryClient();

    const { userId } = useSession();
    const { data: serverVersion } = useHealth();

    const { data: user } = useUser(userId);
    const { configuration } = useCurrentUserConfig();
    const { mutate: saveUser } = useSaveUser();
    const { mutate: deleteUser } = useDeleteUser();

    const { data: company = [] } = useCompany();
    const { mutate: saveCompany } = useSaveCompany();
    const { mutate: deleteCompany } = useDeleteCompany();

    const [venuesCollapsed, setVenuesCollapsed] = useState(true);
    const [friendsCollapsed, setFriendsCollapsed] = useState(true);

    const addVenue = useCallback(
        (venue: string) => {
            if (!userId) {
                return;
            }

            const knownVenueNames = [
                ...new Set(
                    [...configuration.venues.knownVenueNames, venue].sort(),
                ),
            ];

            saveUser({
                userId,
                configuration: MergeConfiguration(configuration, {
                    venues: {
                        knownVenueNames,
                    },
                }),
            });
        },
        [saveUser, userId, configuration],
    );

    const addFriend = useCallback(
        (firstName: string, lastName: string) => {
            saveCompany({ firstName, lastName });
        },
        [saveCompany],
    );

    const removeVenue = useCallback(
        (venue: string) => {
            if (!(userId && configuration)) return;

            saveUser({
                userId: userId,
                configuration: {
                    ...configuration,
                    venues: {
                        knownVenueNames:
                            configuration.venues.knownVenueNames.filter(
                                (v) => v !== venue,
                            ),
                    },
                },
            });
        },
        [saveUser, userId, configuration],
    );

    const handleDeleteAccount = useCallback(() => {
        if (!userId) return;

        Alert.alert(
            "Confirm Delete Account",
            "This will permanently delete all watch history, reviews and other account data",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                    isPreferred: true,
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        deleteUser({ userId });
                        signOut();
                    },
                },
            ],
        );
    }, [userId, signOut, deleteUser]);

    const showAdminButton = user && "isAdmin" in user && user.isAdmin;

    return (
        <ScreenLayout
            meta={
                <Stack.Screen
                    options={{
                        title: user
                            ? `${user.firstName} ${user.lastName}`
                            : "...",
                        headerLeft: () => (
                            <HeaderCloseAction onClose={router.back} />
                        ),
                    }}
                />
            }
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                automaticallyAdjustKeyboardInsets
                contentContainerStyle={styles.container}
            >
                {user ? (
                    <>
                        <Section title="Details">
                            <SectionContent>
                                <TextInput
                                    label="First Name"
                                    value={user.firstName}
                                    disabled
                                />
                                <TextInput
                                    label="Last Name"
                                    value={user.lastName}
                                    disabled
                                />
                            </SectionContent>
                        </Section>

                        <Section title="Customisation">
                            <SectionContent>
                                <SegmentedControl
                                    label="Rating System"
                                    options={
                                        [
                                            { label: "5 Star", value: 5 },
                                            { label: "10 Star", value: 10 },
                                        ] as const
                                    }
                                    value={configuration.ratings.starCount}
                                    onChange={({ value }) =>
                                        saveUser({
                                            userId: user.userId,
                                            configuration: MergeConfiguration(
                                                configuration,
                                                {
                                                    ratings: {
                                                        starCount: value,
                                                    },
                                                },
                                            ),
                                        })
                                    }
                                />
                            </SectionContent>
                            <Pressable
                                aria-expanded={!venuesCollapsed}
                                role="button"
                                style={[
                                    styles.collapsibleHeading,
                                    styles.padded,
                                ]}
                                onPress={() =>
                                    setVenuesCollapsed(!venuesCollapsed)
                                }
                            >
                                <Text
                                    variant="label"
                                    style={styles.indentedElement}
                                >
                                    Known Venues
                                </Text>
                                <Icon
                                    iconSet={Octicons}
                                    iconName={
                                        venuesCollapsed
                                            ? "chevron-down"
                                            : "chevron-up"
                                    }
                                />
                            </Pressable>
                            <CollapsiblePanel collapsed={venuesCollapsed}>
                                <View style={styles.padded}>
                                    <View style={styles.listGroup}>
                                        {configuration.venues.knownVenueNames.map(
                                            (venue) => (
                                                <ContextMenu
                                                    key={venue}
                                                    actions={[
                                                        {
                                                            key: "delete",
                                                            label: "Delete",
                                                        },
                                                    ]}
                                                    onActionPress={() =>
                                                        removeVenue(venue)
                                                    }
                                                    tabIndex={0}
                                                >
                                                    <ListItem
                                                        heading={
                                                            <Text>{venue}</Text>
                                                        }
                                                        corners="square"
                                                        theme={{
                                                            surface: {
                                                                backgroundColor:
                                                                    palette
                                                                        .color
                                                                        .inset,
                                                            },
                                                        }}
                                                        actions={[
                                                            <SwipeAction
                                                                label="Delete"
                                                                iconSet={
                                                                    Octicons
                                                                }
                                                                key="delete"
                                                                iconName="dash"
                                                                variant="destructive"
                                                                onPress={() =>
                                                                    removeVenue(
                                                                        venue,
                                                                    )
                                                                }
                                                            />,
                                                        ]}
                                                    />
                                                </ContextMenu>
                                            ),
                                        )}
                                    </View>
                                </View>
                                <View style={styles.padded}>
                                    <View
                                        style={[
                                            styles.inputGroup,
                                            !configuration.venues
                                                .knownVenueNames.length &&
                                                styles.inputGroupRoundedTop,
                                        ]}
                                    >
                                        <ListEntry
                                            actionAccessibilityLabel="Add venue"
                                            onAdd={addVenue}
                                            placeholder="Add venue"
                                            maxLength={80}
                                        />
                                    </View>
                                </View>
                            </CollapsiblePanel>

                            <Pressable
                                aria-expanded={!friendsCollapsed}
                                role="button"
                                style={[
                                    styles.collapsibleHeading,
                                    styles.padded,
                                ]}
                                onPress={() =>
                                    setFriendsCollapsed(!friendsCollapsed)
                                }
                            >
                                <Text
                                    variant="label"
                                    style={styles.indentedElement}
                                >
                                    Saved Friends
                                </Text>
                                <Icon
                                    iconSet={Octicons}
                                    iconName={
                                        friendsCollapsed
                                            ? "chevron-down"
                                            : "chevron-up"
                                    }
                                />
                            </Pressable>
                            <CollapsiblePanel collapsed={friendsCollapsed}>
                                <View style={styles.padded}>
                                    <View style={styles.listGroup}>
                                        {company.map(
                                            ({
                                                companyId,
                                                firstName,
                                                lastName,
                                            }) => (
                                                <ContextMenu
                                                    key={companyId}
                                                    actions={[
                                                        {
                                                            key: "delete",
                                                            label: "Delete",
                                                        },
                                                    ]}
                                                    onActionPress={() =>
                                                        deleteCompany({
                                                            companyId,
                                                        })
                                                    }
                                                    tabIndex={0}
                                                >
                                                    <ListItem
                                                        heading={
                                                            <Text>{`${firstName} ${lastName}`}</Text>
                                                        }
                                                        corners="square"
                                                        theme={{
                                                            surface: {
                                                                backgroundColor:
                                                                    palette
                                                                        .color
                                                                        .inset,
                                                            },
                                                        }}
                                                        actions={[
                                                            <SwipeAction
                                                                label="Delete"
                                                                iconSet={
                                                                    Octicons
                                                                }
                                                                key="delete"
                                                                iconName="dash"
                                                                variant="destructive"
                                                                onPress={() =>
                                                                    deleteCompany(
                                                                        {
                                                                            companyId,
                                                                        },
                                                                    )
                                                                }
                                                            />,
                                                        ]}
                                                    />
                                                </ContextMenu>
                                            ),
                                        )}
                                    </View>
                                </View>
                                <View style={styles.padded}>
                                    <View
                                        style={[
                                            styles.inputGroup,
                                            !company.length &&
                                                styles.inputGroupRoundedTop,
                                        ]}
                                    >
                                        <ListDualEntry
                                            actionAccessibilityLabel="Add friend"
                                            firstPlaceholder="First name"
                                            secondPlaceholder="Last name"
                                            onAdd={addFriend}
                                            maxLength={40}
                                        />
                                    </View>
                                </View>
                            </CollapsiblePanel>
                        </Section>
                    </>
                ) : null}

                <Section title="Account">
                    <SectionContent>
                        <Action label="Change Password" disabled />
                        <Action
                            label="Log Out"
                            onPress={() => {
                                router.back();
                                signOut();
                            }}
                        />
                        <Action
                            label="Delete Account"
                            onPress={handleDeleteAccount}
                        />
                    </SectionContent>
                </Section>
                <Section title="Framerate">
                    <SectionContent>
                        {showAdminButton && (
                            <Action
                                label="Administration"
                                onPress={() => router.push("/administration")}
                            />
                        )}
                        <Action
                            label="Credits"
                            onPress={() => router.push("/credits")}
                        />
                        <Action
                            label="Clear cache"
                            onPress={() => queryClient.clear()}
                        />
                        <Text variant="caption">
                            Client: {expo.version} / Server: {serverVersion}
                        </Text>
                    </SectionContent>
                </Section>
            </ScrollView>
        </ScreenLayout>
    );
};

const createStyles = defineStyles(({ palette, appTheme }) => ({
    container: {
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom,
    },
    padded: {
        paddingHorizontal: appTheme.page.horizontal,
    },
    indentedElement: {
        paddingLeft: palette.spacing.small,
    },
    collapsibleHeading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: palette.spacing.medium,
    },
    listGroup: {
        backgroundColor: palette.color.inset,
        borderTopLeftRadius: palette.border.radius.loose,
        borderTopRightRadius: palette.border.radius.loose,
        overflow: "hidden",
    },
    inputGroup: {
        backgroundColor: palette.color.inset,
        borderBottomLeftRadius: palette.border.radius.loose,
        borderBottomRightRadius: palette.border.radius.loose,
    },
    inputGroupRoundedTop: {
        borderTopLeftRadius: palette.border.radius.loose,
        borderTopRightRadius: palette.border.radius.loose,
    },
}));

export default Profile;
