import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { sdk } from "@/lib/cms";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const GetShowcaseSchema = z.object({
	slug: z
		.string({ error: "Slug must be a valid string" })
		.min(3, { error: "Slug must be at least 3 characters long" })
		.max(100, { error: "Slug cannot exceed 100 characters" })
		.regex(SLUG_REGEX, {
			error:
				"Slug must contain only lowercase letters, numbers, and single hyphens",
		}),
});

export const getShowcase = createServerFn({ method: "GET" })
	.validator(GetShowcaseSchema)
	.handler(async ({ data }) => {
		const projects = await sdk.find({
			collection: "projects",
			where: {
				slug: {
					equals: data.slug,
				},
			},
			limit: 1,
			depth: 2,
		});

		return projects.docs[0];
	});
