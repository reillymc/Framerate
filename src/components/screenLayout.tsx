import type { FC } from "react";
import { useIsPreview } from "expo-router";
import { Stack } from "expo-router/stack";

import type { ScreenLayoutProps } from "./screenLayout.types";

export const ScreenLayout: FC<ScreenLayoutProps> = ({
    options,
    tail,
    empty,
    errored,
    loading,
    search,
    children,
    isEmpty,
    isErrored,
    isLoading,
    isSearching,
}) => {
    const isPreview = useIsPreview();
    const meta =
        options && !isPreview ? <Stack.Screen options={options} /> : null;

    let content = children;
    if (isLoading) {
        content = loading ?? children;
    } else if (isErrored && isEmpty) {
        content = errored ?? children;
    } else if (isEmpty) {
        content = empty ?? children;
    } else if (isSearching) {
        content = search ?? children;
    }

    return (
        <>
            {meta}
            {content}
            {tail}
        </>
    );
};
