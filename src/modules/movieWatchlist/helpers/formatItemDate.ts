import { format, parseISO } from "date-fns";

import { displayFullNumeric } from "@/helpers/dateHelper";

export const formatItemDate = (
    rawDate: string | undefined,
    isOlder?: boolean,
) => {
    if (!rawDate) return "Unknown";

    if (isOlder) {
        return displayFullNumeric(rawDate);
    }

    return format(parseISO(rawDate), "EEEE, do");
};
