import { describe, expect, it } from "vitest";

import { absolutePublicUrl } from "./public-url";

describe("absolutePublicUrl", () => {
	it("resolves relative paths against the public origin", () => {
		expect(
			absolutePublicUrl("/static-og.png", "https://portfolio.example/path"),
		).toBe("https://portfolio.example/static-og.png");
	});

	it("preserves already absolute media URLs", () => {
		expect(
			absolutePublicUrl(
				"https://cdn.example.com/image.png",
				"https://portfolio.example",
			),
		).toBe("https://cdn.example.com/image.png");
	});
});
