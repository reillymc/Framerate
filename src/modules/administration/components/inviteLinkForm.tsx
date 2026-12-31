import { type FC, useEffect, useState } from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Button } from "@reillymc/react-native-components/actions";
import { Status } from "@reillymc/react-native-components/feedback";
import { TextInput } from "@reillymc/react-native-components/forms";

import { defineStyles, useStyles } from "@/theme";

interface InviteLinkFormProps {
    onGenerateInviteLink: (email: string) => void;
    onReset: () => void;
    status: "idle" | "pending" | "success" | "error";
    style?: StyleProp<ViewStyle>;
}

export const InviteLinkForm: FC<InviteLinkFormProps> = ({
    onGenerateInviteLink,
    onReset,
    status,
    style,
}) => {
    const styles = useStyles(createStyles);
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (status === "success") {
            setEmail("");
        }
    }, [status]);

    const handleGenerate = () => {
        if (!email || status === "pending") return;

        onGenerateInviteLink(email);
    };

    const handleEmailChange = (value: string) => {
        if (status !== "idle") {
            onReset();
        }
        setEmail(value);
    };

    return (
        <View style={[styles.section, style]}>
            {status === "error" && (
                <Status
                    message="An error occurred when generating the invite link"
                    tone="error"
                    iconSet={Octicons}
                    iconName="x-circle-fill"
                />
            )}
            {status === "success" && (
                <Status
                    message="Invitation link copied to clipboard"
                    tone="success"
                    iconSet={Octicons}
                    iconName="check-circle-fill"
                />
            )}
            <TextInput
                disabled={status === "pending"}
                autoCapitalize="none"
                keyboardType="email-address"
                label="Recipient Email"
                textContentType="emailAddress"
                value={email}
                onChangeText={handleEmailChange}
                onSubmitEditing={handleGenerate}
                style={styles.sectionElement}
            />
            <Button
                label="Submit"
                onPress={handleGenerate}
                disabled={!email || status === "pending"}
                style={styles.submitButton}
            />
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    section: {
        marginLeft: palette.spacing.medium,
    },
    sectionElement: {
        marginTop: palette.spacing.medium,
    },
    submitButton: {
        marginTop: palette.spacing.large,
        marginBottom: palette.spacing.large * 2,
    },
}));
