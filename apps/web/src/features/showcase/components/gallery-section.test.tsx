import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { GallerySection } from "./gallery-section";

const image = {
	id: 1,
	alt: "Project screenshot",
	url: "https://cdn.example.com/project.png",
	createdAt: "2026-01-01T00:00:00.000Z",
	updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("GallerySection", () => {
	afterEach(cleanup);

	it("starts with the live preview and switches to a selected image", () => {
		render(
			<GallerySection
				livePreviewUrl="https://project.example.com"
				livePreviewTitle="Project"
				projectMediaImages={[image]}
				projectThumbnail={{}}
			/>,
		);

		expect(screen.getByTitle("Thumbnail preview of Project")).toBeTruthy();

		fireEvent.click(screen.getByAltText("Project screenshot"));

		expect(screen.queryByTitle("Thumbnail preview of Project")).toBeNull();
		expect(
			screen
				.getAllByRole("img", { name: "Project screenshot" })[0]
				?.getAttribute("src"),
		).toBe(image.url);
	});

	it("does not render media controls when no images are available", () => {
		render(
			<GallerySection
				livePreviewUrl="https://project.example.com"
				livePreviewTitle="Project"
				projectMediaImages={[]}
				projectThumbnail={{}}
			/>,
		);

		expect(screen.getByTitle("Thumbnail preview of Project")).toBeTruthy();
		expect(screen.queryByRole("button")).toBeNull();
	});
});
