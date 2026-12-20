import {
    openBrowserAsync,
    WebBrowserPresentationStyle,
} from "expo-web-browser";
import { fireEvent, render } from "@testing-library/react-native";

import { MediaLinks } from "@/components/mediaLinks";
import { MediaType } from "@/constants/mediaTypes";
import { AppThemeProvider } from "@/theme";

jest.mock("expo-web-browser", () => ({
    ...jest.requireActual("expo-web-browser"),
    openBrowserAsync: jest.fn(),
}));

describe("MediaLinks", () => {
    beforeEach(() => {
        (openBrowserAsync as jest.Mock).mockClear();
    });

    it("replaces link placeholders and calls openBrowserAsync", async () => {
        const { getByRole } = await render(
            <AppThemeProvider>
                <MediaLinks
                    mediaType={MediaType.Movie}
                    imdbId="tt001122"
                    tmdbId={12345}
                    seasonNumber={2}
                    episodeNumber={3}
                    mediaExternalLinks={[
                        {
                            name: "Example",
                            enabled: true,
                            icon: {
                                uri: "https://example.com/icon.png",
                                uriDark: "https://example.com/icon-dark.png",
                            },
                            links: {
                                movie: "https://example.com/{{imdbId}}/{{tmdbId}}/{{seasonNumber}}/{{episodeNumber}}",
                            },
                        },
                    ]}
                />
            </AppThemeProvider>,
        );

        const link = getByRole("link");
        await fireEvent.press(link);

        expect(openBrowserAsync).toHaveBeenCalledTimes(1);
        expect(openBrowserAsync).toHaveBeenCalledWith(
            "https://example.com/tt001122/12345/2/3",
            { presentationStyle: WebBrowserPresentationStyle.PAGE_SHEET },
        );
    });

    it("does not render a link when placeholders remain undefined", async () => {
        const { queryByRole } = await render(
            <AppThemeProvider>
                <MediaLinks
                    mediaType={MediaType.Movie}
                    imdbId="tt001122"
                    tmdbId={12345}
                    mediaExternalLinks={[
                        {
                            name: "Example",
                            enabled: true,
                            icon: {
                                uri: "https://example.com/icon.png",
                                uriDark: "https://example.com/icon-dark.png",
                            },
                            links: {
                                movie: "https://example.com/{{imdbId}}/{{tmdbId}}/{{seasonNumber}}/{{episodeNumber}}",
                            },
                        },
                    ]}
                />
            </AppThemeProvider>,
        );

        expect(queryByRole("link")).toBeNull();
        expect(openBrowserAsync).not.toHaveBeenCalled();
    });
});
