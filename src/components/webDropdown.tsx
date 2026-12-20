import {
    Children,
    cloneElement,
    type FC,
    type ReactElement,
    type ReactNode,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import {
    Modal,
    Pressable,
    StyleSheet,
    useWindowDimensions,
    View,
    type ViewInstance,
} from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Tag, TagIcon } from "@reillymc/react-native-components/display";
import { Icon } from "@reillymc/react-native-components/icons";
import { Text } from "@reillymc/react-native-components/typography";

import { type AppStylesContext, useStyles } from "@/theme";

interface WebDropdownMenuProps {
    trigger: ReactNode;
    children?:
        | ReactElement<MenuOptionProps | MenuDecoratorProps>
        | Array<ReactElement<MenuOptionProps | MenuDecoratorProps>>;
    dropdownWidth?: number;
}

export const WebDropdownMenu: FC<WebDropdownMenuProps> = ({
    trigger,
    children,
    dropdownWidth = 280,
}) => {
    const triggerRef = useRef<ViewInstance>(null);
    const [position, setPosition] = useState({ x: 0, y: 0, width: 0 });

    const [visible, setVisible] = useState(false);

    const { width: screenWidth } = useWindowDimensions();
    const styles = useStyles(createStyles);

    useEffect(() => {
        if (triggerRef.current && visible) {
            triggerRef.current.measure((_fx, _fy, width, height, px, py) => {
                setPosition({
                    x: px,
                    y: py + height,
                    width: width,
                });
            });
        }
    }, [visible]);

    const parsedChildren = useMemo(
        () =>
            Children.map(children, (child) => {
                if (!child) return undefined;
                const props = child.props;
                if ("onSelect" in props) {
                    return cloneElement(child, {
                        ...props,
                        onSelect: () => {
                            setVisible(false);
                            props.onSelect();
                        },
                    });
                }
                return child;
            }),
        [children],
    );

    return (
        <View>
            <Pressable onPress={() => setVisible(true)}>
                <View ref={triggerRef}>{trigger}</View>
            </Pressable>
            {visible && (
                <Modal
                    transparent
                    visible={visible}
                    onRequestClose={() => setVisible(false)}
                >
                    <Pressable
                        onPress={() => setVisible(false)}
                        style={styles.modalOverlay}
                    >
                        <View
                            style={[
                                styles.menu,
                                {
                                    top: position.y + 8,
                                    left:
                                        position.x + dropdownWidth > screenWidth
                                            ? position.x -
                                              dropdownWidth +
                                              position.width
                                            : position.x,
                                },
                            ]}
                        >
                            {parsedChildren}
                        </View>
                    </Pressable>
                </Modal>
            )}
        </View>
    );
};

const createStyles = ({
    appTheme: { border, color, spacing },
}: AppStylesContext) =>
    StyleSheet.create({
        modalOverlay: {
            flex: 1,
            justifyContent: "flex-start",
            alignItems: "flex-start",
        },
        menu: {
            position: "absolute",
            backgroundColor: color.foreground,
            borderRadius: border.radius.regular,
            padding: spacing.small,
            shadowColor: color.shadow,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            width: 280,
            elevation: 8,
            gap: 8,
            borderColor: color.border,
            borderWidth: border.width.regular,
        },
        menuOption: {
            padding: spacing.small,
        },
    });

type MenuOptionProps = {
    onSelect: () => void;
    children: ReactNode;
};

export const MenuOption: FC<MenuOptionProps> = ({ onSelect, children }) => {
    const styles = useStyles(createStyles);

    return (
        <Pressable onPress={onSelect} style={styles.menuOption}>
            {children}
        </Pressable>
    );
};

type MenuDecoratorProps = {
    children: ReactNode;
};

export const MenuDecorator: FC<MenuDecoratorProps> = ({ children }) => children;

type MenuOptionContentToggleProps = {
    title: string;
    selected?: boolean;
};

export const MenuOptionContentToggle: FC<MenuOptionContentToggleProps> = ({
    title,
    selected,
}: MenuOptionContentToggleProps) => {
    return (
        <View
            style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
            }}
        >
            <Text ellipsizeMode="tail" numberOfLines={1}>
                {title}
            </Text>
            {selected && <Icon iconSet={Octicons} iconName="check" />}
        </View>
    );
};

type DropdownButtonProps = {
    label: string;
};

export const DropdownButton: FC<DropdownButtonProps> = ({ label }) => {
    return (
        <Tag
            label={label}
            tone="light"
            icon={<TagIcon iconSet={Octicons} iconName="chevron-down" />}
            style={{
                borderRadius: 8,
                paddingVertical: 8,
                paddingHorizontal: 16,
                gap: 4,
            }}
        />
    );
};
