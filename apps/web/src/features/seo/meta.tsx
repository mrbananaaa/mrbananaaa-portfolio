export type Meta = React.DetailedHTMLProps<
	React.MetaHTMLAttributes<HTMLMetaElement>,
	HTMLMetaElement
>;

export const meta = (siteUrl: string): Meta[] => {
	const socialImageUrl = new URL("/static-og.png", siteUrl).toString();

	return [
	{
		charSet: "utf-8",
	},
	{
		name: "viewport",
		content: "width=device-width, initial-scale=1",
	},
	{
		title: "Devyan Astagiri — Full-Stack Engineer | mrbananaaa",
	},
	{
		name: "description",
		content:
			"Portfolio of Devyan Dewandaru Astagiri, also known as mrbananaaa, a self-taught full-stack engineer focused on scalable systems, APIs, and modern web applications",
	},
	// Open Graph
	{
		property: "og:title",
		content: "Devyan Dewandaru Astagiri — Full-Stack Engineer",
	},
	{
		property: "og:description",
		content:
			"Self-taught full-stack engineer focused on APIs, real-time systems, and scalable web applications.",
	},
	{
		property: "og:type",
		content: "website",
	},
	{
		property: "og:image",
		content: socialImageUrl,
	},
	{
		property: "og:url",
		content: siteUrl,
	},
	// X / Twitter
	{
		name: "twitter:card",
		content: "summary_large_image",
	},
	{
		name: "twitter:url",
		content: siteUrl,
	},
	{
		name: "twitter:image",
		content: socialImageUrl,
	},
	{
		name: "twitter:title",
		content: "Devyan Dewandaru Astagiri — Full-Stack Engineer",
	},
	{
		name: "twitter:description",
		content:
			"Self-taught full-stack engineer focused on APIs, real-time systems, and scalable web applications.",
	},
	];
};
