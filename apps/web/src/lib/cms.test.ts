import { describe, expect, it } from "vitest";

import { isPopulated } from "./cms";

describe("isPopupulated", () => {
	it("accepts populated relationships", () => {
		expect(isPopulated({ id: 1, alt: "Screenshot" })).toBe(true);
	});

	it.each([null, undefined, 1, "1"])("rejects %s", (value) => {
		expect(isPopulated(value)).toBe(false);
	});
});
