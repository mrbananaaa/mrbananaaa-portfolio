import { type Block } from "payload";

export const About: Block = {
	slug: "about",
	fields: [
		{
			type: "relationship",
			relationTo: "images",
			hasMany: false,
			name: "avatar",
		},
	],
};
