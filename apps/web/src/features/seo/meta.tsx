export type Meta = React.DetailedHTMLProps<
	React.MetaHTMLAttributes<HTMLMetaElement>,
	HTMLMetaElement
>;

export const meta = (baseUrl: string): Meta[] => [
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
		content: `/static-og.png`,
	},
	{
		property: "og:url",
		content: `${baseUrl}`,
	},
	// X / Twitter
	{
		name: "twitter:card",
		content: "summary_large_image",
	},
	{
		name: "twitter:url",
		content: `${baseUrl}`,
	},
	{
		name: "twitter:image",
		content: "/static-og.png",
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
