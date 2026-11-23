import { type LandingPage } from "@repo/types/payload-types";
import { describe, expect, it } from "vitest";

import { filterSocialLinks } from "./utils";

describe("filterSocialLinks", () => {
	it("keeps complete links and supplies stable fallback ids", () => {
		const result = filterSocialLinks({
			"social-link": {
				links: [
					{ id: "github", label: "GitHub", url: "https://github.com/example" },
					{ label: "LinkedIn", url: "https://linkedin.com/in/example" },
				],
			},
		} as LandingPage);

		expect(result).toEqual([
			{
				id: "github",
				label: "GitHub",
				url: "https://github.com/example",
			},
			{
				id: "1",
				label: "LinkedIn",
				url: "https://linkedin.com/in/example",
			},
		]);
	});

	it("drops links missing a label or URL", () => {
		expect(
			filterSocialLinks({
				"social-link": {
					links: [
						{ label: "Missing URL", url: "" },
						{ label: "", url: "https://example.com" },
					],
				},
			} as LandingPage),
		).toEqual([]);
	});
});
