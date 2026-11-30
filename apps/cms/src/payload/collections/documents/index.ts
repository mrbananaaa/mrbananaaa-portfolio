import { type CollectionConfig } from "payload";

import { serverEnv } from "@/config/env";

import { admin, anyone } from "../users/access";

export const Documents: CollectionConfig = {
	slug: "documents",
	admin: {
		group: "Media",
	},
	access: {
		read: anyone,
		create: admin,
		update: admin,
		delete: admin,
	},
	upload: {
		mimeTypes: [
			"application/pdf",
			"application/msword",
			"application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
		],
		disableLocalStorage: serverEnv.NODE_ENV === "production",
	},
	fields: [
		{
			name: "title",
			type: "text",
			required: true, // e.g., "Q3 Financial Report"
		},
		{
			name: "category",
			type: "select",
			options: ["Whitepaper", "Invoice", "Manual", "Other"],
			defaultValue: "Other",
		},
	],
};
