import {
    useComponentThemes,
    usePalette,
} from "@reillymc/react-native-components/theme";

import { getItemLayout } from "@/helpers/getItemLayout";

import { usePosterDimensions } from "./usePosterDimensions";

const SECTION_FOOTER_HEIGHT = 32;

export const usePosterSectionListLayout = <T>() => {
    const palette = usePalette();
    const theme = useComponentThemes();
    const { height: posterHeight } = usePosterDimensions({ size: "tiny" });

    const headingLineHeight = Math.ceil(
        theme.text.font.heading.size * palette.font.lineHeightScale,
    );
    const captionLineHeight = Math.ceil(
        theme.text.font.caption.size * palette.font.lineHeightScale,
    );
    const bodyLineHeight = Math.ceil(
        theme.text.font.body.size * palette.font.lineHeightScale,
    );
    const displayLineHeight = theme.text.font.display.size;

    const itemHeight =
        Math.max(
            posterHeight,
            headingLineHeight * 2 + palette.spacing.tiny + captionLineHeight,
        ) +
        theme.listItem.surface.paddingTop +
        theme.listItem.surface.paddingBottom;
    const listHeaderHeight = bodyLineHeight + palette.spacing.large;
    const sectionHeaderHeight = displayLineHeight + palette.spacing.small;

    const getItemHeight = getItemLayout<T>({
        getItemHeight: itemHeight,
        getSectionHeaderHeight: sectionHeaderHeight,
        getSectionFooterHeight: SECTION_FOOTER_HEIGHT,
        getListHeaderHeight: listHeaderHeight,
    });

    return {
        getItemHeight,
        text: {
            listHeaderLineHeight: bodyLineHeight,
            sectionHeadingLineHeight: displayLineHeight,
        },
        heights: {
            itemHeight,
            listHeaderHeight,
            sectionHeaderHeight,
            sectionFooterHeight: SECTION_FOOTER_HEIGHT,
        },
    };
};
