import { type Block, type Field } from "payload";

const MarqueeHeroFields: Field[] = [
	{
		type: "array",
		name: "marqueetext",
		label: "Marquee Text",
		labels: {
			singular: "Marquee Text",
			plural: "Marquee Texts",
		},
		admin: {
			condition: (_data, siblingData) => {
				return siblingData?.type === "marquee-hero";
			},
		},
		fields: [
			{
				type: "text",
				name: "text",
			},
		],
	},
	{
		type: "checkbox",
		name: "withimage",
		label: "With Image?",
		admin: {
			condition: (_data, siblingData) => {
				return siblingData?.type === "marquee-hero";
			},
		},
	},
	{
		type: "upload",
		name: "image",
		relationTo: "images",
		hasMany: false,
		admin: {
			condition: (_data, siblingData) => Boolean(siblingData?.withimage),
		},
		validate: (value, { siblingData }) => {
			if ("withimage" in siblingData && !value) {
				return "image is required when with image checked";
			}

			return true;
		},
	},
];

export const Hero: Block = {
	slug: "hero",
	fields: [
		{
			type: "select",
			name: "type",
			options: [{ label: "Marquee Hero", value: "marquee-hero" }],
		},
		...MarqueeHeroFields,
	],
};
