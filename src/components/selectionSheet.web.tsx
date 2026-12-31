import { type FC, useEffect, useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    useWindowDimensions,
    View,
} from "react-native";
import Octicons from "@react-native-vector-icons/octicons/static";
import { Action } from "@reillymc/react-native-components/actions";
import { MenuItem } from "@reillymc/react-native-components/overlays";
import { usePalette } from "@reillymc/react-native-components/theme";
import { Text } from "@reillymc/react-native-components/typography";

import { defineStyles, useStyles } from "@/theme";

import type { SelectionSheetProps } from "./selectionSheet";

type AnchorRect = {
    x: number;
    y: number;
    width: number;
    height: number;
};

type MeasurableAnchor = {
    measure?: (
        callback: (
            x: number,
            y: number,
            width: number,
            height: number,
            pageX: number,
            pageY: number,
        ) => void,
    ) => void;
    querySelector?: (selector: string) => Element | null;
};

const MIN_PANEL_WIDTH = 240;

const measureAnchor = (
    anchorRef: SelectionSheetProps["anchorRef"],
    setAnchorRect: (rect: AnchorRect) => void,
) => {
    const anchor = anchorRef?.current as MeasurableAnchor | null | undefined;
    if (!anchor) return;

    const fieldElement = anchor.querySelector?.('[role="button"]');
    const fieldRect = fieldElement?.getBoundingClientRect?.();

    if (fieldRect && fieldRect.width > 0 && fieldRect.height > 0) {
        setAnchorRect({
            x: fieldRect.left,
            y: fieldRect.top,
            width: fieldRect.width,
            height: fieldRect.height,
        });
        return;
    }

    anchor.measure?.((_x, _y, width, height, pageX, pageY) => {
        if (width > 0 && height > 0) {
            setAnchorRect({
                x: pageX,
                y: pageY,
                width,
                height,
            });
        }
    });
};

export const SelectionSheet: FC<SelectionSheetProps> = ({
    isPresented,
    title,
    items,
    selectedItems,
    selectionMode,
    onSelectItem,
    onClear,
    onDismiss,
    anchorRef,
}) => {
    const styles = useStyles(createStyles);
    const palette = usePalette();
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const [anchorRect, setAnchorRect] = useState<AnchorRect>();

    useEffect(() => {
        if (isPresented) {
            measureAnchor(anchorRef, setAnchorRect);
        }
    }, [anchorRef, isPresented]);

    useEffect(() => {
        if (
            !isPresented ||
            typeof window === "undefined" ||
            typeof window.addEventListener !== "function"
        )
            return;

        const target = window;
        const handleResize = () => measureAnchor(anchorRef, setAnchorRect);
        target.addEventListener("resize", handleResize);

        return () => target.removeEventListener?.("resize", handleResize);
    }, [anchorRef, isPresented]);

    useEffect(() => {
        if (
            !isPresented ||
            typeof window === "undefined" ||
            typeof window.addEventListener !== "function"
        )
            return;

        const target = window;
        const handleKeyDown = (event: Event) => {
            if ("key" in event && event.key === "Escape") {
                onDismiss();
            }
        };

        target.addEventListener("keydown", handleKeyDown);

        return () => target.removeEventListener?.("keydown", handleKeyDown);
    }, [isPresented, onDismiss]);

    const anchor = anchorRect ?? {
        x: 16,
        y: 16,
        width: 280,
        height: 44,
    };

    const panelWidth = Math.min(
        Math.max(anchor.width, MIN_PANEL_WIDTH),
        Math.max(MIN_PANEL_WIDTH, screenWidth - palette.spacing.small * 2),
    );
    const spaceBelow =
        screenHeight -
        (anchor.y + anchor.height) -
        palette.spacing.tiny -
        palette.spacing.small;
    const spaceAbove = anchor.y - palette.spacing.tiny - palette.spacing.small;
    const openAbove = spaceBelow < 200 && spaceAbove > spaceBelow;
    const availableHeight = openAbove ? spaceAbove : spaceBelow;
    const maxHeight = Math.max(160, Math.min(480, availableHeight));
    const showClear = selectionMode === "multi" && selectedItems.length > 0;
    const menuMaxHeight = Math.max(120, maxHeight - (showClear ? 52 : 0));
    const preferredLeft =
        anchor.x + panelWidth > screenWidth
            ? anchor.x + anchor.width - panelWidth
            : anchor.x;
    const left = Math.min(
        Math.max(palette.spacing.small, preferredLeft),
        Math.max(
            palette.spacing.small,
            screenWidth - panelWidth - palette.spacing.small,
        ),
    );
    const verticalStyle = openAbove
        ? { bottom: screenHeight - anchor.y + palette.spacing.tiny }
        : { top: anchor.y + anchor.height + palette.spacing.tiny };

    return (
        <Modal transparent visible={isPresented} onRequestClose={onDismiss}>
            <View style={styles.modalOverlay}>
                <View
                    accessibilityLabel={title}
                    role="menu"
                    style={[
                        styles.panel,
                        {
                            left,
                            width: panelWidth,
                            maxHeight,
                            backgroundColor: palette.color.elevated,
                            ...verticalStyle,
                        },
                    ]}
                >
                    {showClear && (
                        <View style={styles.header}>
                            <Action label="Clear" onPress={onClear} />
                        </View>
                    )}
                    {items.length > 0 ? (
                        <ScrollView
                            style={{ maxHeight: menuMaxHeight }}
                            keyboardShouldPersistTaps="handled"
                        >
                            {items.map((item) => {
                                const selected = selectedItems.some(
                                    (selectedItem) =>
                                        selectedItem.value === item.value,
                                );

                                return (
                                    <MenuItem
                                        key={item.value.toString()}
                                        accessibilityLabel={
                                            selected
                                                ? `${item.label}, selected`
                                                : item.label
                                        }
                                        label={item.label}
                                        description={item.description}
                                        iconSet={Octicons}
                                        iconName={
                                            selected ? "check" : undefined
                                        }
                                        role="menuitem"
                                        onPress={() => onSelectItem(item)}
                                    />
                                );
                            })}
                        </ScrollView>
                    ) : (
                        <Text variant="body" style={styles.empty}>
                            No options available
                        </Text>
                    )}
                </View>
                <Pressable
                    accessible={false}
                    onPress={onDismiss}
                    style={styles.backdrop}
                    tabIndex={-1}
                />
            </View>
        </Modal>
    );
};

const createStyles = defineStyles(({ palette }) => ({
    modalOverlay: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "flex-start",
    },
    panel: {
        position: "absolute",
        zIndex: 1,
        borderRadius: palette.border.radius.regular,
        overflow: "hidden",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        paddingHorizontal: palette.spacing.small,
        paddingVertical: palette.spacing.tiny,
        borderBottomColor: palette.color.border,
        borderBottomWidth: 1,
    },
    empty: {
        paddingHorizontal: palette.spacing.medium,
        paddingVertical: palette.spacing.large,
    },
    backdrop: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 0,
    },
}));
