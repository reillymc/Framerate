import type { FC } from "react";
import Octicons from "@react-native-vector-icons/octicons/static";

import { HeaderIconAction } from "./headerIconAction";

interface HeaderDoneActionProps {
    disabled?: boolean;
    onDone: () => void;
}

export const HeaderDoneAction: FC<HeaderDoneActionProps> = ({
    disabled,
    onDone,
}) => (
    <HeaderIconAction
        accessibilityLabel="Done"
        disabled={disabled}
        iconSet={Octicons}
        iconName="check"
        onPress={onDone}
    />
);
