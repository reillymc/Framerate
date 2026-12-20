import {
    IconAction,
    type IconActionProps,
} from "@reillymc/react-native-components/actions";
import type { IconComponentProps } from "@reillymc/react-native-components/icons";

type HeaderIconActionProps<G extends string> = IconActionProps &
    IconComponentProps<G>;

export const HeaderIconAction = <G extends string>({
    style,
    ...props
}: HeaderIconActionProps<G>) => {
    return (
        <IconAction
            {...props}
            style={[
                {
                    width: 36,
                    height: 36,
                    justifyContent: "center",
                    alignItems: "center",
                },
                style,
            ]}
        />
    );
};
