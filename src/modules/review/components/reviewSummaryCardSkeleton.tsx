import type { FC } from "react";

import { PosterSkeleton, TextSkeleton } from "@/components";

import { ReviewSummaryCardScaffold } from "./reviewSummaryCardScaffold";

export const ReviewSummaryCardSkeleton: FC = () => (
    <ReviewSummaryCardScaffold
        poster={<PosterSkeleton size="tiny" removeMargin />}
        header={
            <>
                <TextSkeleton variant="heading" width="72%" />
                <TextSkeleton variant="label" width="38%" />
            </>
        }
        body={
            <>
                <TextSkeleton variant="body" width="100%" />
                <TextSkeleton variant="body" width="88%" />
            </>
        }
    />
);
