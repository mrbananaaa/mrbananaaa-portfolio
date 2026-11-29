import {
	type Image,
	type LandingPage,
	type Project,
} from "@repo/types/payload-types";

export const SOCIAL_LINKS: NonNullable<LandingPage["social-link"]>["links"] = [
	{
		label: "Github",
		url: "https://github.com/mrbananaaa",
	},
	{
		label: "Instagram",
		url: "https://www.instagram.com/mr.bananaaa69",
	},
	{
		label: "WhatsApp",
		url: "https://wa.me/message/NCWEAPJES7FVK1",
	},
	{
		label: "Threads",
		url: "https://www.threads.com/@mr.bananaaa69",
	},
	{
		label: "Email",
		url: "mailto:mailme.mrbananaaaid@gmail.com",
	},
];

export const seedHeaderLayout = (
	logo: Image | undefined,
): LandingPage["header-layout"] => ({
	logos: {
		type: "text",
		text: "mr. bananaaa",
		image: logo?.id,
	},
	nav: [
		{
			type: "hash",
			label: "About",
			hash: "about",
		},
		{
			type: "hash",
			label: "Stack",
			hash: "stack",
		},
		{
			type: "hash",
			label: "Showcase",
			hash: "showcase",
		},
		{
			type: "hash",
			label: "Contact",
			hash: "contact",
		},
	],
});

export const seedMetadata = (
	ogImage: Image | undefined,
): LandingPage["metadata"] => {
	return {
		page: {
			title: "Devyan Astagiri — Full-Stack Engineer | mrbananaaa",
			description:
				"Portfolio of Devyan Dewandaru Astagiri, also known as mrbananaaa, a self-taught full-stack engineer focused on scalable systems, APIs, and modern web applications",
		},
		og: {
			title: "Devyan Dewandaru Astagiri — Full-Stack Engineer",
			description:
				"Self-taught full-stack engineer focused on APIs, real-time systems, and scalable web applications.",
			type: "website",
			url: "https://dev.banana.com",
			site_name: "mrbananaaa",
			image: ogImage?.id ?? 0,
		},
	};
};

export const seedPageLayout = ({
	heroImage,
	showcases,
}: {
	heroImage: Image;
	showcases: Project[];
}): LandingPage["page-layout"] => {
	return {
		layouts: [
			{
				blockName: "HeroBlock",
				blockType: "hero",
				type: "marquee-hero",
				marqueetext: [
					{
						text: "Passionate Craftsmanship.",
					},
					{
						text: "Where Beauty Meets Simplicity.",
					},
				],
				withimage: true,
				image: heroImage,
			},
			{
				blockName: "AboutBlock",
				blockType: "about",
			},
			{
				blockName: "StackBlock",
				blockType: "techstack",
			},
			{
				blockName: "ShowcaseBlock",
				blockType: "showcase",
				showcases,
			},
			{
				blockName: "ContactBlock",
				blockType: "contact",
			},
		],
	};
};
