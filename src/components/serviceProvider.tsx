import type { FC, PropsWithChildren } from "react";

import { resolveBaseUrl } from "@/helpers/host";
import { ServiceContext, type ServiceContextType } from "@/hooks";
import { useSession } from "@/modules/auth";

import {
    AdministrationApi,
    CompanyApi,
    Configuration,
    LoggerMiddleware,
    MetaApi,
    MovieApi,
    MovieCollectionApi,
    MovieReviewApi,
    MovieWatchlistApi,
    SeasonApi,
    SeasonReviewApi,
    ShowApi,
    ShowCollectionApi,
    ShowReviewApi,
    ShowWatchlistApi,
    SignalMiddleware,
    UserApi,
} from "../services";

export const ServiceProvider: FC<PropsWithChildren> = ({ children }) => {
    const { host, authenticatedFetch } = useSession();

    const serviceConfiguration = new Configuration({
        basePath: resolveBaseUrl(host),
        fetchApi: authenticatedFetch,
        middleware: [LoggerMiddleware, SignalMiddleware],
    });

    const services: ServiceContextType = {
        administration: new AdministrationApi(serviceConfiguration),
        company: new CompanyApi(serviceConfiguration),
        meta: new MetaApi(serviceConfiguration),
        movieCollections: new MovieCollectionApi(serviceConfiguration),
        movieReviews: new MovieReviewApi(serviceConfiguration),
        movies: new MovieApi(serviceConfiguration),
        movieWatchlist: new MovieWatchlistApi(serviceConfiguration),
        seasonReviews: new SeasonReviewApi(serviceConfiguration),
        seasons: new SeasonApi(serviceConfiguration),
        showCollections: new ShowCollectionApi(serviceConfiguration),
        showReviews: new ShowReviewApi(serviceConfiguration),
        shows: new ShowApi(serviceConfiguration),
        showWatchlist: new ShowWatchlistApi(serviceConfiguration),
        users: new UserApi(serviceConfiguration),
    };

    return (
        <ServiceContext.Provider value={services}>
            {children}
        </ServiceContext.Provider>
    );
};
