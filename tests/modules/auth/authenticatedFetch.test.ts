import { createAuthenticatedFetch } from "@/modules/auth/authenticatedFetch";
import {
    createSessionRefreshController,
    type SessionSnapshot,
} from "@/modules/auth/sessionRefresh";
import type { FetchAPI } from "@/services";

const credentials = {
    accessToken: "access-1",
    refreshToken: "refresh-1",
    userId: "user-1",
    baseUrl: "https://api.test",
};

const response = (status: number) =>
    ({
        status,
        ok: status >= 200 && status < 300,
    }) as Response;

const authorization = (init?: RequestInit) =>
    new Headers(init?.headers).get("Authorization");

const flushPromises = () =>
    new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
    });

type StoredCredentials = {
    accessToken: string;
    refreshToken: string;
    userId: string;
    baseUrl: string | undefined;
};

const createHarness = (
    refreshAccessToken = jest.fn(),
    baseFetch = jest.fn(),
    persistAccessToken?: (snapshot: SessionSnapshot) => void | Promise<void>,
) => {
    let storedCredentials: StoredCredentials | null = credentials;

    const controller = createSessionRefreshController({
        refreshAccessToken,
        onAccessTokenRefreshed:
            persistAccessToken ??
            ((snapshot) => {
                storedCredentials = {
                    accessToken: snapshot.accessToken,
                    refreshToken: snapshot.refreshToken,
                    userId: snapshot.userId,
                    baseUrl: snapshot.baseUrl,
                };
            }),
    });
    const expireSession = (epoch: number) => {
        if (controller.endSession(epoch)) {
            storedCredentials = null;
        }
    };
    const authenticatedFetch = createAuthenticatedFetch({
        getCredentials: controller.getSnapshot,
        refreshAccessToken: controller.refreshAfterUnauthorized,
        expireSession,
        fetch: baseFetch as unknown as FetchAPI,
    });

    const endSession = () => {
        controller.endSession();
        storedCredentials = null;
    };

    controller.startSession(credentials);

    return {
        authenticatedFetch,
        refreshAccessToken,
        baseFetch,
        endSession,
        storedCredentials: () => storedCredentials,
    };
};

describe("authenticated requests", () => {
    it("refreshes an expired access token and retries the request", async () => {
        const refreshAccessToken = jest.fn().mockResolvedValue("access-2");
        const baseFetch = jest.fn(
            async (_input: unknown, init?: RequestInit) =>
                authorization(init) === "Bearer access-1"
                    ? response(401)
                    : response(200),
        );
        const harness = createHarness(refreshAccessToken, baseFetch);

        const result = await harness.authenticatedFetch(
            "https://api.test/api/v1/movies",
        );

        expect(result.status).toBe(200);
        expect(refreshAccessToken).toHaveBeenCalledTimes(1);
        expect(harness.storedCredentials()?.accessToken).toBe("access-2");
    });

    it("shares one refresh between simultaneous requests", async () => {
        let finishRefresh!: (token: string) => void;
        const refreshAccessToken = jest.fn(
            () =>
                new Promise<string>((resolve) => {
                    finishRefresh = resolve;
                }),
        );
        const baseFetch = jest.fn(
            async (_input: unknown, init?: RequestInit) =>
                authorization(init) === "Bearer access-1"
                    ? response(401)
                    : response(200),
        );
        const harness = createHarness(refreshAccessToken, baseFetch);

        const first = harness.authenticatedFetch(
            "https://api.test/api/v1/movies",
        );
        const second = harness.authenticatedFetch(
            "https://api.test/api/v1/shows",
        );
        await flushPromises();
        finishRefresh("access-2");

        const results = await Promise.all([first, second]);

        expect(results.map(({ status }) => status)).toEqual([200, 200]);
        expect(refreshAccessToken).toHaveBeenCalledTimes(1);
    });

    it("clears the session when a request is still unauthorized after refreshing", async () => {
        const refreshAccessToken = jest.fn().mockResolvedValue("access-2");
        const harness = createHarness(
            refreshAccessToken,
            jest.fn().mockResolvedValue(response(401)),
        );

        const result = await harness.authenticatedFetch(
            "https://api.test/api/v1/movies",
        );

        expect(result.status).toBe(401);
        expect(refreshAccessToken).toHaveBeenCalledTimes(1);
        expect(harness.storedCredentials()).toBeNull();
    });

    it("clears the session when the refresh request is rejected", async () => {
        const rejected = Object.assign(new Error("Invalid refresh token"), {
            response: { status: 400 },
        });
        const harness = createHarness(
            jest.fn().mockRejectedValue(rejected),
            jest.fn().mockResolvedValue(response(401)),
        );

        const result = await harness.authenticatedFetch(
            "https://api.test/api/v1/movies",
        );

        expect(result.status).toBe(401);
        expect(harness.storedCredentials()).toBeNull();
    });

    it("clears the session when the refresh response has no token", async () => {
        const harness = createHarness(
            jest.fn().mockResolvedValue(""),
            jest.fn().mockResolvedValue(response(401)),
        );

        const result = await harness.authenticatedFetch(
            "https://api.test/api/v1/movies",
        );

        expect(result.status).toBe(401);
        expect(harness.storedCredentials()).toBeNull();
    });

    it("does not retry after the session ends while refreshed credentials are being saved", async () => {
        let finishSaving!: () => void;
        const refreshAccessToken = jest.fn().mockResolvedValue("access-2");
        const baseFetch = jest.fn().mockResolvedValue(response(401));
        const harness = createHarness(
            refreshAccessToken,
            baseFetch,
            () =>
                new Promise<void>((resolve) => {
                    finishSaving = resolve;
                }),
        );

        const request = harness.authenticatedFetch(
            "https://api.test/api/v1/movies",
        );
        await flushPromises();
        harness.endSession();
        finishSaving();

        const result = await request;

        expect(result.status).toBe(401);
        expect(baseFetch).toHaveBeenCalledTimes(1);
        expect(harness.storedCredentials()).toBeNull();
    });

    it("keeps the session when the refresh service is unavailable", async () => {
        const unavailable = Object.assign(new Error("Service unavailable"), {
            response: { status: 503 },
        });
        const harness = createHarness(
            jest.fn().mockRejectedValue(unavailable),
            jest.fn().mockResolvedValue(response(401)),
        );

        await expect(
            harness.authenticatedFetch("https://api.test/api/v1/movies"),
        ).rejects.toBe(unavailable);

        expect(harness.storedCredentials()).toEqual(credentials);
    });
});
