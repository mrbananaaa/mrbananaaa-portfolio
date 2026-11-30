import { type Project } from "@repo/types/payload-types";
import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

import { type Serializable } from "@/types/serializable";

import { findProject } from "./showcase.server";

export const getShowcase = createServerFn()
	.validator((data: { slug: string }) => data)
	.handler(async ({ data }) => {
		const project = await findProject(data.slug);
		if (!project) throw notFound();
		return project as Serializable<Project>;
	});
