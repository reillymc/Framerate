import { getErrorStatus } from "@/services/errors";

type SessionCredentials = {
    accessToken: string;
    refreshToken: string;
    userId: string;
    baseUrl: string | undefined;
};

export type SessionSnapshot = SessionCredentials & {
    epoch: number;
};

type SessionRefreshOptions = {
    refreshAccessToken: (
        refreshToken: string,
        baseUrl: string | undefined,
    ) => Promise<string>;
    onAccessTokenRefreshed: (snapshot: SessionSnapshot) => void | Promise<void>;
};

class SessionRefreshController {
    private snapshot: SessionSnapshot | null = null;
    private epoch = 0;
    private refreshInFlight: Promise<string | null> | null = null;

    constructor(private readonly options: SessionRefreshOptions) {}

    getSnapshot = () => this.snapshot;

    startSession = (credentials: SessionCredentials): SessionSnapshot => {
        this.epoch += 1;
        this.refreshInFlight = null;
        this.snapshot = { ...credentials, epoch: this.epoch };
        return this.snapshot;
    };

    endSession = (expectedEpoch?: number) => {
        if (
            expectedEpoch !== undefined &&
            this.snapshot?.epoch !== expectedEpoch
        ) {
            return false;
        }

        this.epoch += 1;
        this.refreshInFlight = null;
        this.snapshot = null;
        return true;
    };

    refreshAfterUnauthorized = (
        failedAccessToken: string,
        failedEpoch: number,
    ): Promise<string | null> => {
        const current = this.snapshot;
        if (!current || current.epoch !== failedEpoch) {
            return Promise.resolve(null);
        }

        if (current.accessToken !== failedAccessToken) {
            return Promise.resolve(current.accessToken);
        }

        if (this.refreshInFlight) {
            return this.refreshInFlight;
        }

        const promise = this.performRefresh(
            current.refreshToken,
            current.baseUrl,
            failedEpoch,
        );
        this.refreshInFlight = promise;

        const clearRequest = () => {
            if (this.refreshInFlight === promise) {
                this.refreshInFlight = null;
            }
        };
        void promise.then(clearRequest, clearRequest);

        return promise;
    };

    private performRefresh = async (
        refreshToken: string,
        baseUrl: string | undefined,
        expectedEpoch: number,
    ): Promise<string | null> => {
        let accessToken: string;

        try {
            accessToken = await this.options.refreshAccessToken(
                refreshToken,
                baseUrl,
            );
        } catch (error) {
            const status = getErrorStatus(error);
            if (
                status !== undefined &&
                status >= 400 &&
                status < 500 &&
                status !== 408 &&
                status !== 429
            ) {
                return null;
            }
            throw error;
        }

        if (typeof accessToken !== "string" || !accessToken) {
            return null;
        }

        const latest = this.snapshot;
        if (!latest || latest.epoch !== expectedEpoch) {
            return null;
        }

        const updated = { ...latest, accessToken };
        this.snapshot = updated;
        await this.options.onAccessTokenRefreshed(updated);

        if (this.snapshot?.epoch !== expectedEpoch) {
            return null;
        }

        return accessToken;
    };
}

export const createSessionRefreshController = (
    options: SessionRefreshOptions,
) => new SessionRefreshController(options);
