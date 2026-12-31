import type { FC } from "react";
import { Alert, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Action } from "@reillymc/react-native-components/actions";
import { Text } from "@reillymc/react-native-components/typography";

import {
    ContentStateView,
    HeaderCloseAction,
    InputSkeleton,
    ScreenLayout,
    Section,
    SectionContent,
    SegmentedControl,
} from "@/components";
import { useHealth } from "@/hooks";
import { useSession } from "@/modules/auth";
import {
    SavedFriendsPanel,
    useCompany,
    useDeleteCompany,
    useSaveCompany,
} from "@/modules/company";
import {
    KnownVenuesPanel,
    MergeConfiguration,
    UserDetails,
    useCurrentUserConfig,
    useDeleteUser,
    useSaveUser,
    useUser,
} from "@/modules/user";
import { clearQueryCache } from "@/services/queryClient";
import { defineStyles, useStyles } from "@/theme";

import { expo } from "../../../app.json" with { type: "json" };

const ratingOptions: { label: string; value: 5 | 10 }[] = [
    { label: "5 Star", value: 5 },
    { label: "10 Star", value: 10 },
];

const getServerVersionLabel = (
    serverVersion: string | null | undefined,
    isLoading: boolean,
    isError: boolean,
) => {
    if (serverVersion !== null && serverVersion !== undefined) {
        return serverVersion;
    }
    if (isLoading) return "Loading...";
    if (isError) return "Unavailable";
    return "Unknown";
};

const Profile: FC = () => {
    const router = useRouter();
    const styles = useStyles(createStyles);
    const { signOut } = useSession();

    const { userId } = useSession();
    const {
        data: serverVersion,
        isError: isHealthError,
        isLoading: isHealthLoading,
    } = useHealth();

    const {
        data: user,
        error: userError,
        isError: isUserError,
        isLoading: isUserLoading,
        refetch: refetchUser,
    } = useUser(userId);
    const { configuration } = useCurrentUserConfig();
    const { mutate: saveUser } = useSaveUser();
    const { mutate: deleteUser } = useDeleteUser();

    const {
        data: company = [],
        error: companyError,
        isError: isCompanyError,
        isLoading: isCompanyLoading,
        refetch: refetchCompany,
    } = useCompany();
    const { mutate: saveCompany } = useSaveCompany();
    const { mutate: deleteCompany } = useDeleteCompany();

    const addVenue = (venue: string) => {
        if (!(userId && user)) {
            return;
        }

        const knownVenueNames = [
            ...new Set([...configuration.venues.knownVenueNames, venue].sort()),
        ];

        saveUser({
            userId,
            configuration: MergeConfiguration(configuration, {
                venues: {
                    knownVenueNames,
                },
            }),
        });
    };

    const addFriend = (firstName: string, lastName: string) => {
        saveCompany({ firstName, lastName });
    };

    const removeVenue = (venue: string) => {
        if (!(userId && configuration)) return;

        saveUser({
            userId,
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
    };

    const handleDeleteAccount = () => {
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
    };

    const showAdminButton = user && "isAdmin" in user && user.isAdmin;
    const serverVersionLabel = getServerVersionLabel(
        serverVersion,
        isHealthLoading,
        isHealthError,
    );

    return (
        <ScreenLayout
            options={{
                title: user ? `${user.firstName} ${user.lastName}` : "Profile",
                headerLeft: () => <HeaderCloseAction onClose={router.back} />,
            }}
        >
            <ScrollView
                contentInsetAdjustmentBehavior="always"
                keyboardShouldPersistTaps="handled"
                automaticallyAdjustKeyboardInsets
                contentContainerStyle={styles.container}
            >
                <Section title="My Details">
                    <UserDetails
                        user={user}
                        isLoading={isUserLoading}
                        isError={isUserError}
                        error={userError}
                        onRetry={() => void refetchUser()}
                    />
                </Section>
                <Section title="Customisation">
                    <SectionContent>
                        <ContentStateView
                            isLoading={isUserLoading}
                            loading={<InputSkeleton label="Rating System" />}
                        >
                            <SegmentedControl
                                label="Rating System"
                                options={ratingOptions}
                                value={configuration.ratings.starCount}
                                onChange={({ value: starCount }) => {
                                    if (!user) return;
                                    saveUser({
                                        userId: user.userId,
                                        configuration: MergeConfiguration(
                                            configuration,
                                            { ratings: { starCount } },
                                        ),
                                    });
                                }}
                            />
                        </ContentStateView>
                        <KnownVenuesPanel
                            venues={configuration.venues.knownVenueNames}
                            isLoading={isUserLoading}
                            onAdd={addVenue}
                            onRemove={removeVenue}
                        />
                        <SavedFriendsPanel
                            company={company}
                            error={companyError}
                            isError={isCompanyError}
                            isLoading={isCompanyLoading}
                            onAdd={addFriend}
                            onDelete={(companyId) =>
                                deleteCompany({ companyId })
                            }
                            onRetry={() => void refetchCompany()}
                        />
                    </SectionContent>
                </Section>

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
                            onPress={() => void clearQueryCache()}
                        />
                        <Text variant="caption">
                            {`Client: ${expo.version} / Server: ${serverVersionLabel}`}
                        </Text>
                    </SectionContent>
                </Section>
            </ScrollView>
        </ScreenLayout>
    );
};

const createStyles = defineStyles(({ appTheme }) => ({
    container: {
        paddingTop: appTheme.page.top,
        paddingBottom: appTheme.page.bottom,
    },
}));

export default Profile;
