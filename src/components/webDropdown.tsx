import { type FC, type ReactNode, useEffect, useRef, useState } from "react";
import {
    Modal,
    Pressable,
    useWindowDimensions,
    View,
    type ViewInstance,
} from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Tag, TagIcon } from "@reillymc/react-native-components/display";
import { Menu, MenuItem } from "@reillymc/react-native-components/overlays";

import { defineStyles, useStyles } from "@/theme";

export type WebDropdownItem =
    | {
          key: string;
          label: string;
          selected?: boolean;
          onSelect: () => void;
      }
    | {
          key: string;
          type: "separator";
      };

interface WebDropdownMenuProps {
    trigger: ReactNode;
    items: ReadonlyArray<WebDropdownItem>;
    accessibilityLabel?: string;
    dropdownWidth?: number;
}

export const WebDropdownMenu: FC<WebDropdownMenuProps> = ({
    trigger,
    items,
    accessibilityLabel,
    dropdownWidth = 280,
}) => {
    const triggerRef = useRef<ViewInstance>(null);
    const [position, setPosition] = useState({ x: 0, y: 0, width: 0 });

    const [visible, setVisible] = useState(false);

    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const styles = useStyles(createStyles);
    const availableHeight =
        Number.isFinite(screenHeight) && screenHeight > 0 && position.y > 0
            ? screenHeight - position.y - 24
            : 480;
    const maxHeight = Math.max(160, Math.min(480, availableHeight));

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

    return (
        <View>
            <Pressable
                accessibilityLabel={accessibilityLabel}
                aria-expanded={visible}
                onPress={() => setVisible(true)}
                role="button"
            >
                <View ref={triggerRef}>{trigger}</View>
            </Pressable>
            <Modal
                transparent
                visible={visible}
                onRequestClose={() => setVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View
                        accessibilityLabel={accessibilityLabel}
                        role="menu"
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
                                width: dropdownWidth,
                            },
                        ]}
                    >
                        <Menu
                            data={items}
                            theme={{ maxHeight }}
                            keyExtractor={(item) => item.key}
                            renderItem={({ item }) => {
                                if ("type" in item) {
                                    return (
                                        <View
                                            role="separator"
                                            style={styles.separator}
                                        />
                                    );
                                }

                                return (
                                    <MenuItem
                                        accessibilityLabel={
                                            item.selected
                                                ? `${item.label}, selected`
                                                : item.label
                                        }
                                        label={item.label}
                                        iconSet={Octicons}
                                        iconName={
                                            item.selected ? "check" : undefined
                                        }
                                        highlighted={item.selected}
                                        role="menuitem"
                                        onPress={() => {
                                            setVisible(false);
                                            item.onSelect();
                                        }}
                                    />
                                );
                            }}
                        />
                    </View>
                    <Pressable
                        accessible={false}
                        onPress={() => setVisible(false)}
                        style={styles.backdrop}
                        tabIndex={-1}
                    />
                </View>
            </Modal>
        </View>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    modalOverlay: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "flex-start",
    },
    menu: {
        position: "absolute",
        zIndex: 1,
    },
    backdrop: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 0,
    },
    separator: {
        height: 2,
        width: "100%",
        borderRadius: palette.border.radius.tight,
        backgroundColor: palette.color.border,
    },
}));

type DropdownButtonProps = {
    label: string;
};

export const DropdownButton: FC<DropdownButtonProps> = ({ label }) => {
    return (
        <Tag
            label={label}
            tone="light"
            icon={<TagIcon iconSet={Octicons} iconName="chevron-down" />}
        />
    );
};
