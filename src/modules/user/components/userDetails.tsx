import type { FC } from "react";
import { TextInput } from "@reillymc/react-native-components/forms";

import {
    ContentStateView,
    ErrorState,
    InputSkeleton,
    SectionContent,
} from "@/components";
import { getErrorSummary } from "@/services/errors";

import type { UserProfile } from "../models";

interface UserDetailsProps {
    user: UserProfile | undefined;
    error: unknown;
    isError: boolean;
    isLoading: boolean;
    onRetry: () => void;
}

export const UserDetails: FC<UserDetailsProps> = ({
    user,
    error,
    isError,
    isLoading,
    onRetry,
}) => (
    <ContentStateView
        isLoading={isLoading}
        isErrored={isError}
        isEmpty={!user}
        loading={
            <SectionContent>
                <InputSkeleton label="First Name" />
                <InputSkeleton label="Last Name" />
            </SectionContent>
        }
        errored={
            <ErrorState
                variant="inline"
                message={getErrorSummary(error)}
                onRetry={onRetry}
            />
        }
    >
        {user && (
            <SectionContent>
                <TextInput label="First Name" value={user.firstName} disabled />
                <TextInput label="Last Name" value={user.lastName} disabled />
            </SectionContent>
        )}
    </ContentStateView>
);
