import { describe, expect, it } from "vitest";

import { isPopupulated } from "./cms";

describe("isPopupulated", () => {
	it("accepts populated relationships", () => {
		expect(isPopupulated({ id: 1, alt: "Screenshot" })).toBe(true);
	});

	it.each([null, undefined, 1, "1"])("rejects %s", (value) => {
		expect(isPopupulated(value)).toBe(false);
	});
});
