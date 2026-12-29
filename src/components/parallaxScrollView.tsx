import type { FC, ReactElement } from "react";
import { type ScrollViewProps, View } from "react-native";
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedRef,
    useAnimatedStyle,
    useScrollOffset,
} from "react-native-reanimated";
import { ScrollViewMarker } from "react-native-screens/experimental";

import { defineStyles, useStyles } from "@/theme";

const HEADER_HEIGHT = 300;
const CONTENT_OVERLAP = 20;

type Props = {
    headerImage: ReactElement;
} & ScrollViewProps;

export const ParallaxScrollView: FC<Props> = ({
    headerImage,
    contentContainerStyle,
    ...props
}: Props) => {
    const scrollRef = useAnimatedRef<Animated.ScrollView>();
    const scrollOffset = useScrollOffset(scrollRef);
    const styles = useStyles(createStyles);

    const headerAnimatedStyle = useAnimatedStyle(() => {
        const minScale = 1;
        const maxScale = 2;

        const translateY = interpolate(
            scrollOffset.value,
            [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
            [-HEADER_HEIGHT * 0.5, 0, HEADER_HEIGHT * 0.6],
            Extrapolation.CLAMP,
        );

        const scale = interpolate(
            scrollOffset.value,
            [-HEADER_HEIGHT, 0],
            [maxScale, minScale],
            Extrapolation.CLAMP,
        );

        const opacity = interpolate(
            scrollOffset.value,
            [0, HEADER_HEIGHT / 3, HEADER_HEIGHT / 1.5],
            [1, 1, 0],
            Extrapolation.CLAMP,
        );

        return {
            transform: [{ translateY }, { scale }],
            opacity,
        };
    });

    return (
        <ScrollViewMarker
            scrollEdgeEffects={{ top: "soft" }}
            style={styles.scrollMarker}
        >
            <Animated.ScrollView
                {...props}
                ref={scrollRef}
                scrollEventThrottle={16}
                contentInsetAdjustmentBehavior="never"
                style={styles.scroll}
            >
                <Animated.View
                    style={[
                        styles.header,
                        { height: HEADER_HEIGHT },
                        headerAnimatedStyle,
                    ]}
                >
                    {headerImage}
                </Animated.View>
                <View style={[styles.content, contentContainerStyle]}>
                    {props.children}
                </View>
            </Animated.ScrollView>
        </ScrollViewMarker>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    scrollMarker: {
        flex: 1,
    },
    scroll: {
        flex: 1,
        backgroundColor: palette.color.background,
    },
    content: {
        marginTop: -CONTENT_OVERLAP,
    },
    header: {
        width: "100%",
        overflow: "hidden",
    },
}));
