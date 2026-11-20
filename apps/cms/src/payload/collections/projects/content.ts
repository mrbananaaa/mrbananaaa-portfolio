import { type Field } from "payload";

export const ContentFields: Field[] = [
	{
		type: "group",
		name: "brief",
		fields: [
			{
				type: "richText",
				name: "context",
			},
			{
				type: "richText",
				name: "goals",
			},
			{
				type: "richText",
				name: "constraints",
			},
			{
				type: "richText",
				name: "role",
			},
		],
	},
	// INFO: deep dive
	{
		type: "array",
		name: "detail",
		fields: [
			{
				type: "text",
				name: "title",
			},
			{
				type: "textarea",
				name: "problem",
			},
			{
				type: "textarea",
				name: "implementation",
			},
			{
				type: "textarea",
				name: "decision",
			},
			{
				type: "textarea",
				name: "result",
			},
		],
	},
	{
		type: "array",
		name: "features",
		fields: [
			{
				type: "text",
				name: "title",
			},
			{
				type: "text",
				name: "description",
			},
		],
	},
	{
		type: "group",
		name: "outcome",
		fields: [
			{
				type: "textarea",
				name: "description",
			},
			{
				type: "textarea",
				name: "evidence",
			},
		],
	},
	{
		type: "array",
		name: "reflection",
		fields: [
			{
				type: "textarea",
				name: "lessons",
			},
			{
				type: "textarea",
				name: "next-step",
			},
		],
	},
];
