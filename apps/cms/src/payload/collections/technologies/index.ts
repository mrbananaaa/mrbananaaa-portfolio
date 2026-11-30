import { type CollectionConfig } from "payload";

import { admin, anyone } from "../users/access";

export const Technologies: CollectionConfig = {
	slug: "technologies",
	admin: {
		useAsTitle: "name",
	},
	access: {
		create: admin,
		read: anyone,
		update: admin,
		delete: admin,
	},
	fields: [
		{
			type: "text",
			name: "name",
		},
	],
};
