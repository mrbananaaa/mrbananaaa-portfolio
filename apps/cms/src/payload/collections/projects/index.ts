import { type CollectionConfig, slugField } from "payload";

import { serverEnv } from "@/config/env";

import { admin, anyone, checkRole } from "../users/access";
import { ContentFields } from "./content";
import { HeroFields } from "./hero";
import { MediaFields } from "./media";
import { MetadataFields } from "./metadata";

export const Projects: CollectionConfig = {
	slug: "projects",
	access: {
		admin: ({ req: { user } }) => {
			if (!user) return false;

			return checkRole(["admin"], user);
		},
		create: admin,
		read: anyone,
		update: admin,
		delete: admin,
	},
	admin: {
		useAsTitle: "slug",
		livePreview: {
			url: ({ data }) => {
				if (data?.slug) {
					return `${serverEnv.LANDING_UPSTREAM_URL}/showcase/${data.slug}`;
				}

				return `${serverEnv.LANDING_UPSTREAM_URL}/showcase/not-found`;
			},
		},
	},
	fields: [
		{
			type: "tabs",
			tabs: [
				{
					name: "metadata",
					label: "Metadata",
					admin: {
						description: "Project metadata",
					},
					fields: MetadataFields,
				},
				{
					name: "hero",
					label: "Hero",
					admin: {
						description: "Project page hero section",
					},
					fields: HeroFields,
				},
				{
					name: "content",
					label: "Content",
					admin: {
						description: "Project content",
					},
					fields: ContentFields,
				},
				{
					name: "media",
					label: "Media",
					admin: {
						description: "Project media",
					},
					fields: MediaFields,
				},
			],
		},
		slugField({
			useAsSlug: "metadata.title",
		}),
		{
			type: "array",
			name: "links",
			label: "Project links",
			labels: {
				singular: "link",
				plural: "links",
			},
			admin: {
				position: "sidebar",
			},
			fields: [
				{
					type: "text",
					name: "label",
				},
				{
					type: "text",
					name: "URL",
				},
				{
					type: "text",
					name: "type",
				},
			],
		},
		{
			type: "relationship",
			relationTo: "technologies",
			hasMany: true,
			name: "technologies",
			admin: {
				position: "sidebar",
			},
			maxDepth: 2,
		},
	],
	versions: {
		drafts: {
			autosave: {
				interval: 375,
			},
		},
		maxPerDoc: 10,
	},
};
