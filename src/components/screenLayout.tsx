import type { FC } from "react";
import { useIsPreview } from "expo-router";
import { Stack } from "expo-router/stack";

import { ContentStateView } from "./contentStateView";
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

    return (
        <>
            {meta}
            <ContentStateView
                isLoading={isLoading}
                isErrored={isErrored}
                isEmpty={isEmpty}
                loading={loading}
                errored={errored}
                empty={empty}
            >
                {isSearching ? (search ?? children) : children}
            </ContentStateView>
            {tail}
        </>
    );
};
