import { Platform, useWindowDimensions } from "react-native";

import { WEB_PAGE_MAX_WIDTH } from "@/constants/layout";

export const usePageWidth = () => {
    const { width } = useWindowDimensions();

    return Platform.OS === "web" ? Math.min(width, WEB_PAGE_MAX_WIDTH) : width;
};
