import { type FC, type PropsWithChildren, useMemo } from "react";

import { parseHost } from "@/helpers/host";
import { ServiceContext, type ServiceContextType } from "@/hooks";
import { useSession } from "@/modules/auth";

import {
    AdministrationApi,
    CompanyApi,
    Configuration,
    LoggerMiddleware,
    MetaApi,
    type Middleware,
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

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export const ServiceProvider: FC<PropsWithChildren> = ({ children }) => {
    const { session, host, signOut } = useSession();

    const unauthorizedMiddleware = useMemo<Middleware>(
        () => ({
            post: (context) => {
                if (context.response?.status === 401) {
                    signOut();
                }
                return Promise.resolve(context.response);
            },
        }),
        [signOut],
    );

    const services: ServiceContextType = useMemo(() => {
        const serviceConfiguration = new Configuration({
            accessToken: session || undefined,
            basePath: parseHost(host).value ?? BASE_URL,
            middleware: [
                LoggerMiddleware,
                SignalMiddleware,
                unauthorizedMiddleware,
            ],
        });

        return {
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
    }, [session, host, unauthorizedMiddleware]);

    return (
        <ServiceContext.Provider value={services}>
            {children}
        </ServiceContext.Provider>
    );
};
