import { type GlobalConfig } from "payload";

import { admin, anyone } from "@/payload/collections/users/access";

import { HeaderLayoutFields } from "./header-layout";
import { MetadataFields } from "./metadata";
import { PageLayoutFields } from "./page-layout";
import { SocialLinkFields } from "./social-link";

export const LandingPage: GlobalConfig = {
	slug: "landing-page",
	access: {
		read: anyone,
		update: admin,
	},
	admin: {
		// TODO: Change with env
		livePreview: {
			url: "https://dev.banana.com/",
			breakpoints: [
				{
					name: "default",
					label: "Default",
					width: 700,
					height: 500,
				},
			],
			openByDefault: true,
		},
	},
	fields: [
		{
			type: "tabs",
			tabs: [
				{
					name: "header-layout",
					label: "Header Layout",
					admin: {
						description: "Landing page header layout",
					},
					fields: HeaderLayoutFields,
				},
				{
					name: "page-layout",
					label: "Page Layout",
					admin: {
						description: "Landing page layout",
					},
					fields: PageLayoutFields,
				},
				{
					name: "metadata",
					label: "Page Metadata",
					admin: {
						description: "The default metadata for the landing page",
					},
					fields: MetadataFields,
				},
				{
					name: "social-link",
					label: "Social Link",
					admin: {
						description: "List of sociall media platform link",
					},
					fields: SocialLinkFields,
				},
			],
		},
	],
};
