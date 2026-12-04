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
		type: "select",
		name: "status",
		options: [
			{ label: "Finished", value: "finished" },
			{ label: "Work In Progress", value: "wip" },
		],
	},
	{
		type: "group",
		name: "thumbnail",
		fields: [
			{
				type: "select",
				name: "type",
				options: [
					{ label: "Live preview thumbnail", value: "livepreview" },
					{ label: "Image thumbnail", value: "image" },
				],
			},
			{
				type: "text",
				name: "live-preview-link",
				label: "Live preview link",
				admin: {
					condition: (_data, siblingData) => {
						return siblingData?.type === "livepreview";
					},
				},
			},
			{
				type: "relationship",
				relationTo: "images",
				hasMany: false,
				name: "image",
				label: "Image",
				admin: {
					condition: (_data, siblingData) => {
						return siblingData?.type === "image";
					},
				},
			},
		],
	},
];
