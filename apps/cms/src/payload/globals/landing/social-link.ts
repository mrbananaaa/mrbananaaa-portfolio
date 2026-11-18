import { type Field } from "payload";

export const SocialLinkFields: Field[] = [
	{
		type: "array",
		name: "links",
		label: "Social Link",
		fields: [
			{
				type: "text",
				name: "label",
				label: "Platform name",
				admin: {
					description: "Used to show on frontend as label",
				},
			},
			{
				type: "text",
				name: "url",
				label: "The link to your profile",
			},
		],
	},
];
