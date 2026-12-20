import type { FC } from "react";
import { StyleSheet } from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { IconAction } from "@reillymc/react-native-components/actions";

import { type AppStylesContext, useStyles } from "@/theme";

interface HeaderCloseActionProps {
    onClose: () => void;
}

export const HeaderCloseAction: FC<HeaderCloseActionProps> = ({ onClose }) => {
    const styles = useStyles(createStyles);

    return (
        <IconAction
            iconSet={Octicons}
            iconName="x"
            style={styles.headerAction}
            onPress={onClose}
        />
    );
};

const createStyles = ({ appTheme: { spacing } }: AppStylesContext) =>
    StyleSheet.create({
        headerAction: {
            marginRight: spacing.large + spacing.small,
            borderRadius: "50%",
            alignItems: "center",
            justifyContent: "center",
        },
    });
