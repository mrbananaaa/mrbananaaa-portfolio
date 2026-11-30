import { type Field } from "payload";

export const MetadataFields: Field[] = [
	{
		type: "text",
		name: "title",
	},
	{
		type: "textarea",
		name: "summary",
	},
	{
		type: "relationship",
		relationTo: "images",
		hasMany: false,
		name: "thumbnail",
	},
	{
		type: "select",
		name: "status",
		options: [
			{ label: "Finished", value: "finished" },
			{ label: "Work In Progress", value: "wip" },
		],
	},
];
