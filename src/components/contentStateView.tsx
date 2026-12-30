import type { FC, ReactNode } from "react";

export interface ContentStateViewProps {
    children?: ReactNode;
    empty?: ReactNode;
    errored?: ReactNode;
    isEmpty?: boolean;
    isErrored?: boolean;
    isLoading?: boolean;
    loading?: ReactNode;
}

export const ContentStateView: FC<ContentStateViewProps> = ({
    children,
    loading,
    errored,
    empty,
    isLoading,
    isErrored,
    isEmpty,
}) => {
    let content = children;
    if (isLoading) {
        content = loading ?? children;
    } else if (isErrored && isEmpty) {
        content = errored ?? children;
    } else if (isEmpty) {
        content = empty ?? children;
    }

    return content;
};
