import { type Field } from "payload";

export const MediaFields: Field[] = [
	{
		type: "relationship",
		relationTo: "images",
		hasMany: true,
		name: "images",
	},
];
