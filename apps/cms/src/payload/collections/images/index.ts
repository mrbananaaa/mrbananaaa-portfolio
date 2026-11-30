import { type CollectionConfig } from "payload";

import { isProd } from "@/config/env";

import { admin, anyone } from "../users/access";

// TODO: ACCESS CONTROL

export const Images: CollectionConfig = {
	slug: "images",
	access: {
		read: anyone,
		create: admin,
		update: admin,
		delete: admin,
	},
	admin: {
		group: "Media",
	},
	upload: {
		mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/svg+xml"],
		disableLocalStorage: isProd,
	},
	fields: [
		{
			name: "alt",
			label: "Alternate Text",
			type: "text",
			required: true,
		},
		{
			name: "caption",
			type: "textarea",
		},
	],
};
