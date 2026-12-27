import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useSession } from "@/modules/auth";
import type { Company } from "@/modules/company";
import { CompanyKeys } from "@/modules/company/hooks/keys";
import type { Show } from "@/modules/show";
import { ShowKeys } from "@/modules/show/hooks/keys";
import type {
    BuildSaveRequest,
    ShowReviewApiCreateRequest,
    ShowReviewApiUpdateRequest,
} from "@/services";

import type { ShowReview } from "../models";
import { ShowReviewKeys, ShowReviewMutationScope } from "./keys";

type ShowReviewSaveRequest = BuildSaveRequest<
    ShowReviewApiCreateRequest,
    ShowReviewApiUpdateRequest,
    "showId",
    "reviewId",
    "saveShowReviewRequest",
    "saveShowReviewRequest"
>;

export const useSaveShowReview = () => {
    const queryClient = useQueryClient();
    const { showReviews } = useFramerateServices();
    const { userId = "" } = useSession();

    return useMutation<
        ShowReview | null,
        unknown,
        ShowReviewSaveRequest,
        { previousEntry?: ShowReview }
    >({
        scope: ShowReviewMutationScope,
        mutationFn: ({ reviewId, showId, ...params }) =>
            reviewId
                ? showReviews.update({
                      reviewId,
                      showId,
                      saveShowReviewRequest: params,
                  })
                : showReviews.create({
                      showId,
                      saveShowReviewRequest: params,
                  }),
        onMutate: async ({ reviewId, showId, ...params }) => {
            if (!reviewId) return {};

            await queryClient.cancelQueries({
                queryKey: ShowReviewKeys.details(reviewId),
            });

            const previousEntry = queryClient.getQueryData<ShowReview>(
                ShowReviewKeys.details(reviewId),
            );
            const showDetails = queryClient.getQueryData<Show>(
                ShowKeys.details(showId),
            );
            const companyList = queryClient.getQueryData<Company[]>(
                CompanyKeys.list(),
            );

            if (showDetails) {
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

                queryClient.setQueryData<ShowReview>(
                    ShowReviewKeys.details(reviewId),
                    (current) =>
                        current && {
                            ...current,
                            ...params,
                            reviewId,
                            userId,
                            show: showDetails,
                            company,
                        },
                );
            }

            return { previousEntry };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!(context && params.reviewId)) return;

            queryClient.setQueryData<ShowReview>(
                ShowReviewKeys.details(params.reviewId),
                context.previousEntry,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: ShowReviewKeys.base,
            }),
    });
};
