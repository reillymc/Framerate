import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useSession } from "@/modules/auth";
import type { Company } from "@/modules/company";
import { CompanyKeys } from "@/modules/company/hooks/keys";
import type { Season } from "@/modules/season";
import { SeasonKeys } from "@/modules/season/hooks/keys";
import type {
    BuildSaveRequest,
    SeasonReviewApiCreateRequest,
    SeasonReviewApiUpdateRequest,
} from "@/services";

import type { SeasonReview } from "../models";
import { SeasonReviewKeys, SeasonReviewMutationScope } from "./keys";

type SeasonReviewSaveRequest = BuildSaveRequest<
    SeasonReviewApiCreateRequest,
    SeasonReviewApiUpdateRequest,
    "showId" | "seasonNumber",
    "reviewId",
    "saveSeasonReviewRequest",
    "saveSeasonReviewRequest"
>;

export const useSaveSeasonReview = () => {
    const queryClient = useQueryClient();
    const { seasonReviews } = useFramerateServices();
    const { userId = "" } = useSession();

    return useMutation<
        SeasonReview | null,
        unknown,
        SeasonReviewSaveRequest,
        { previousEntry?: SeasonReview }
    >({
        scope: SeasonReviewMutationScope,
        mutationFn: ({ reviewId, showId, seasonNumber, ...params }) =>
            reviewId
                ? seasonReviews.update({
                      reviewId,
                      showId,
                      seasonNumber,
                      saveSeasonReviewRequest: params,
                  })
                : seasonReviews.create({
                      showId,
                      seasonNumber,
                      saveSeasonReviewRequest: params,
                  }),
        onMutate: async ({ reviewId, showId, seasonNumber, ...params }) => {
            if (!reviewId) return {};

            await queryClient.cancelQueries({
                queryKey: SeasonReviewKeys.details(reviewId),
            });

            const previousEntry = queryClient.getQueryData<SeasonReview>(
                SeasonReviewKeys.details(reviewId),
            );
            const seasonDetails = queryClient.getQueryData<Season>(
                SeasonKeys.details(showId, seasonNumber),
            );
            const companyList = queryClient.getQueryData<Company[]>(
                CompanyKeys.list(),
            );

            if (seasonDetails) {
                const company = params.company?.map((companyItem) => {
                    const matchedCompany = companyList?.find(
                        ({ companyId }) => companyId === companyItem.companyId,
                    );

                    return {
                        ...companyItem,
                        firstName: matchedCompany?.firstName ?? "...",
                        lastName: matchedCompany?.lastName ?? "...",
                    };
                });

                queryClient.setQueryData<SeasonReview>(
                    SeasonReviewKeys.details(reviewId),
                    (current) =>
                        current && {
                            ...current,
                            ...params,
                            reviewId,
                            userId,
                            season: seasonDetails,
                            company,
                        },
                );
            }

            return { previousEntry };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!(context && params.reviewId)) return;

            queryClient.setQueryData<SeasonReview>(
                SeasonReviewKeys.details(params.reviewId),
                context.previousEntry,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: SeasonReviewKeys.base,
            }),
    });
};
