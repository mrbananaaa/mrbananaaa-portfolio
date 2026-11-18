import { type Field } from "payload";

export const MetadataFields: Field[] = [
	{
		type: "group",
		name: "page",
		label: "Page Section",
		admin: {
			description: "Page title and description",
		},
		fields: [
			{
				type: "text",
				name: "title",
				label: "Page Title",
				required: true,
			},
			{
				type: "text",
				name: "description",
				label: "Page Description",
				required: true,
			},
			{
				type: "upload",
				name: "icon",
				label: "Page Icon",
				required: false,
				relationTo: "images",
				hasMany: false,
			},
		],
	},
	{
		type: "group",
		name: "og",
		label: "Open Graph Section",
		admin: {
			description: "Open graph metadata",
		},
		fields: [
			{
				type: "text",
				name: "title",
				label: "OG Title",
				required: true,
				admin: {
					description:
						"The headline of the page as you want it displayed in the social preview, tag property: og:title",
				},
			},
			{
				type: "text",
				name: "description",
				label: "OG Description",
				required: true,
				admin: {
					description:
						"A short summary or teaser text describing the page content, tag property: og:description",
				},
			},
			{
				type: "text",
				name: "type",
				label: "OG Type",
				required: true,
				admin: {
					description:
						"The nature of your content (e.g: website, article, book, profile), tag property: og:title",
				},
			},
			{
				type: "text",
				name: "url",
				label: "OG Url",
				required: true,
				admin: {
					description:
						"The permanent canonical URL used as the base identifier for the object, tag property: og:title",
				},
			},
			{
				type: "text",
				name: "site_name",
				label: "OG Site Name",
				required: true,
				admin: {
					description:
						"The overall name of the website, tag property: og:site_name",
				},
			},
			{
				type: "upload",
				name: "image",
				label: "OG Image",
				required: true,
				relationTo: "images",
				hasMany: false,
				admin: {
					description:
						"The URL of the visual banner or thumbnail image (recommended size is 1200 x 630 pixels), tag property: og:image",
				},
			},
		],
	},
];
