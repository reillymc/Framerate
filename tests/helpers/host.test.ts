import { parseHost } from "@/helpers/host";

describe("parseHost", () => {
    it("normalizes valid host URLs", () => {
        expect(parseHost("https://example.com/")).toEqual({
            value: "https://example.com",
            isInsecure: false,
        });
        expect(parseHost("https://example.com/api/")).toEqual({
            value: "https://example.com/api",
            isInsecure: false,
        });
    });

    it("allows local HTTP but flags remote HTTP as insecure", () => {
        expect(parseHost("http://localhost:3000")).toEqual({
            value: "http://localhost:3000",
            isInsecure: false,
        });
        expect(parseHost("http://example.com")).toMatchObject({
            value: "http://example.com",
            isInsecure: true,
        });
    });

    it("rejects invalid or unsafe hosts", () => {
        expect(parseHost("not a url")).toMatchObject({ value: null });
        expect(parseHost("javascript:alert(1)")).toMatchObject({ value: null });
        expect(parseHost("https://example.com?foo=bar")).toMatchObject({
            value: null,
        });
        expect(parseHost("  ")).toEqual({ value: null });
    });
});
