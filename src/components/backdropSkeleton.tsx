import type { FC } from "react";

import { Skeleton } from "./skeleton";

export const BackdropSkeleton: FC = () => (
    <Skeleton width="100%" height={300} radius={0} />
);
