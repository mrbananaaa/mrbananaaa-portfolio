import { type Block } from "payload";

export const Title: Block = {
	slug: "title",
	fields: [
		{
			type: "text",
			name: "title",
			required: true,
		},
		{
			type: "text",
			name: "subtitle",
			required: true,
		},
	],
};
