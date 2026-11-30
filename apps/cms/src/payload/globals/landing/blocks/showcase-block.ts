import { type Block } from "payload";

export const Showcase: Block = {
	slug: "showcase",
	fields: [
		{
			type: "relationship",
			relationTo: "projects",
			name: "showcases",
			hasMany: true,
		},
	],
};
