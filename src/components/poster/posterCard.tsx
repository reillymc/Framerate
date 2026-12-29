import type { FC } from "react";
import type { ListItemProps } from "@reillymc/react-native-components/display";
import { Text } from "@reillymc/react-native-components/typography";

import { Poster } from "./poster";
import { PosterCardScaffold } from "./posterCardScaffold";

interface PosterCardProps {
    heading: string;
    subHeading?: string;
    imageUri?: string;
    actions?: ListItemProps["actions"];
    onPress?: () => void;
    asLink?: boolean;
}

export const PosterCard: FC<PosterCardProps> = ({
    heading,
    subHeading,
    imageUri,
    actions,
    onPress,
}) => (
    <PosterCardScaffold
        onPress={onPress}
        actions={actions}
        poster={<Poster imageUri={imageUri} size="tiny" asLink removeMargin />}
        heading={
            <Text variant="heading" numberOfLines={2}>
                {heading}
            </Text>
        }
        description={
            subHeading ? <Text variant="caption">{subHeading}</Text> : undefined
        }
    />
);
