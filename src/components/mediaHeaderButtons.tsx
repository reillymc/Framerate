import type { FC } from "react";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Icon } from "@reillymc/react-native-components/icons";
import { usePalette } from "@reillymc/react-native-components/theme";
import { HeaderButton } from "expo-router/react-navigation";

interface MediaHeaderProps {
    onWatchlist?: boolean;
    onToggleWatchlist?: () => void;
    onAddReview?: () => void;
}

export const MediaHeaderButtons: FC<MediaHeaderProps> = ({
    onWatchlist,
    onAddReview,
    onToggleWatchlist,
}) => {
    const palette = usePalette();

    return (
        <>
            {onToggleWatchlist && (
                <HeaderButton
                    accessibilityLabel={
                        onWatchlist
                            ? "Remove from watchlist"
                            : "Add to watchlist"
                    }
                    onPress={onToggleWatchlist}
                >
                    <Icon
                        iconSet={Octicons}
                        iconName={onWatchlist ? "eye-closed" : "eye"}
                        theme={{ color: palette.color.primary }}
                    />
                </HeaderButton>
            )}
            {onAddReview && (
                <HeaderButton
                    accessibilityLabel="Add watch"
                    onPress={onAddReview}
                >
                    <Icon
                        iconSet={Octicons}
                        iconName="plus"
                        theme={{ color: palette.color.primary }}
                    />
                </HeaderButton>
            )}
        </>
    );
};
