import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useFramerateServices } from "@/hooks";
import { useSession } from "@/modules/auth";
import type { Company } from "@/modules/company";
import { CompanyKeys } from "@/modules/company/hooks/keys";
import type { Movie } from "@/modules/movie";
import { MovieKeys } from "@/modules/movie/hooks/keys";
import type {
    BuildSaveRequest,
    MovieReviewApiCreateRequest,
    MovieReviewApiUpdateRequest,
} from "@/services";

import type { MovieReview } from "../models";
import { MovieReviewKeys, MovieReviewMutationScope } from "./keys";

type MovieReviewSaveRequest = BuildSaveRequest<
    MovieReviewApiCreateRequest,
    MovieReviewApiUpdateRequest,
    "movieId",
    "reviewId",
    "saveMovieReviewRequest",
    "saveMovieReviewRequest"
>;

export const useSaveMovieReview = () => {
    const queryClient = useQueryClient();
    const { movieReviews } = useFramerateServices();
    const { userId = "" } = useSession();

    return useMutation<
        MovieReview | null,
        unknown,
        MovieReviewSaveRequest,
        { previousEntry?: MovieReview }
    >({
        scope: MovieReviewMutationScope,
        mutationFn: ({ reviewId, movieId, ...params }) =>
            reviewId
                ? movieReviews.update({
                      reviewId,
                      movieId,
                      saveMovieReviewRequest: params,
                  })
                : movieReviews.create({
                      movieId,
                      saveMovieReviewRequest: params,
                  }),
        onMutate: async ({ reviewId, movieId, ...params }) => {
            if (!reviewId) return {};

            await queryClient.cancelQueries({
                queryKey: MovieReviewKeys.details(reviewId),
            });

            const previousEntry = queryClient.getQueryData<MovieReview>(
                MovieReviewKeys.details(reviewId),
            );
            const movieDetails = queryClient.getQueryData<Movie>(
                MovieKeys.details(movieId),
            );
            const companyList = queryClient.getQueryData<Company[]>(
                CompanyKeys.list(),
            );

            if (movieDetails) {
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

                queryClient.setQueryData<MovieReview>(
                    MovieReviewKeys.details(reviewId),
                    (current) =>
                        current && {
                            ...current,
                            ...params,
                            reviewId,
                            userId,
                            movie: movieDetails,
                            company,
                        },
                );
            }

            return { previousEntry };
        },
        onError: (error, params, context) => {
            console.warn(error);
            if (!(context && params.reviewId)) return;

            queryClient.setQueryData<MovieReview>(
                MovieReviewKeys.details(params.reviewId),
                context.previousEntry,
            );
        },
        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: MovieReviewKeys.base,
            }),
    });
};
