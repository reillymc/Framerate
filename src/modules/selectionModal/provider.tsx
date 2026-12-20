import {
    type FC,
    type PropsWithChildren,
    useCallback,
    useMemo,
    useState,
} from "react";
import type { ValueItem } from "@reillymc/react-native-components/forms";

import { SelectionModalContext, type SelectionRequest } from "./context";

export const SelectionModalProvider: FC<PropsWithChildren> = ({ children }) => {
    const [request, setRequest] = useState<SelectionRequest>();

    const openSelection = useCallback((next: SelectionRequest) => {
        setRequest(next);
    }, []);

    const applySelection = useCallback(
        (items: ValueItem[]) => {
            request?.onApply(items);
            setRequest(undefined);
        },
        [request],
    );

    const dismissSelection = useCallback(() => {
        setRequest(undefined);
    }, []);

    const value = useMemo(
        () => ({
            request,
            openSelection,
            applySelection,
            dismissSelection,
        }),
        [request, openSelection, applySelection, dismissSelection],
    );

    return (
        <SelectionModalContext.Provider value={value}>
            {children}
        </SelectionModalContext.Provider>
    );
};
