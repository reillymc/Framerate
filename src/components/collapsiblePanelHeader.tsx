import { type FC, useEffect } from "react";
import { Pressable } from "react-native";
import Animated, {
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Icon } from "@reillymc/react-native-components/icons";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

interface CollapsiblePanelHeaderProps {
    collapsed: boolean;
    onPress: () => void;
    title: string;
}

export const CollapsiblePanelHeader: FC<CollapsiblePanelHeaderProps> = ({
    collapsed,
    onPress,
    title,
}) => {
    const styles = useStyles(createStyles);
    const reduceMotion = useReducedMotion();
    const rotation = useSharedValue(collapsed ? 0 : -180);

    useEffect(() => {
        const target = collapsed ? 0 : -180;
        rotation.value = reduceMotion
            ? target
            : withTiming(target, { duration: 200 });
    }, [collapsed, reduceMotion, rotation]);

    const iconStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    return (
        <Pressable
            aria-expanded={!collapsed}
            role="button"
            style={styles.heading}
            onPress={onPress}
        >
            <Text variant="label">{title}</Text>
            <Animated.View style={iconStyle}>
                <Icon iconSet={Octicons} iconName="chevron-down" />
            </Animated.View>
        </Pressable>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    heading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: palette.spacing.medium,
        paddingHorizontal: palette.spacing.medium,
    },
}));
