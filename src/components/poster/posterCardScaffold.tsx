import type { FC, ReactNode } from "react";
import {
    ListItem,
    type ListItemProps,
} from "@reillymc/react-native-components/display";
import { usePalette } from "@reillymc/react-native-components/theme";

interface PosterCardScaffoldProps {
    poster: ReactNode;
    heading: ReactNode;
    description?: ReactNode;
    actions?: ListItemProps["actions"];
    onPress?: () => void;
}

export const PosterCardScaffold: FC<PosterCardScaffoldProps> = ({
    poster,
    description,
    ...props
}) => {
    const palette = usePalette();

    return (
        <ListItem
            {...props}
            avatar={poster}
            content={description}
            corners="square"
            theme={{
                surface: {
                    backgroundColor: palette.color.background,
                },
            }}
            contentContainerStyle={{ gap: palette.spacing.tiny }}
        />
    );
};
