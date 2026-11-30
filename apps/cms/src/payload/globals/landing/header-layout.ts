import { type Field } from "payload";

const LogoFields: Field[] = [
	{
		type: "select",
		name: "type",
		label: "Logo Type",
		options: [
			{ label: "Icon Logo", value: "icon" },
			{ label: "Text Logo", value: "text" },
		],
		required: true,
	},
	{
		type: "text",
		name: "text",
		label: "Text Logo",
		defaultValue: "mr.bananaaa",
	},
	{
		type: "upload",
		name: "image",
		label: "Image Logo",
		relationTo: "images",
		hasMany: false,
	},
];

const NavigationFields: Field[] = [
	{
		type: "select",
		name: "type",
		label: "Navigation Type",
		options: [
			{ label: "Full url navigation", value: "url" },
			{ label: "Hash link navigation", value: "hash" },
		],
	},
	{
		name: "label",
		type: "text",
		defaultValue: "",
		required: true,
	},
	{
		type: "text",
		name: "url",
		defaultValue: "",
		admin: {
			condition: (_, siblingData) => siblingData?.type === "url",
		},
	},
	{
		type: "text",
		name: "hash",
		defaultValue: "",
		admin: {
			condition: (_, siblingData) => siblingData?.type === "hash",
		},
	},
];

export const HeaderLayoutFields: Field[] = [
	{
		type: "group",
		name: "logos",
		fields: LogoFields,
	},
	{
		type: "array",
		name: "nav",
		label: "Navigation Item",
		required: true,
		fields: NavigationFields,
	},
];
