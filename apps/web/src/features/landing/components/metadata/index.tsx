export type Meta = React.DetailedHTMLProps<
	React.MetaHTMLAttributes<HTMLMetaElement>,
	HTMLMetaElement
>;

export interface MetaArgs {
	pageTitle?: string;
	pageDescription?: string;
	ogTitle?: string;
	ogDescription?: string;
	ogType?: string;
	ogSiteName?: string;
	ogUrl?: string;
	ogImageUrl?: string;
}

export const meta = ({
	pageTitle = "",
	pageDescription = "",
	ogTitle = "",
	ogDescription = "",
	ogType = "",
	ogSiteName = "",
	ogUrl = "",
	ogImageUrl = "",
}: MetaArgs): Meta[] => {
	return [
		{
			charSet: "utf-8",
		},
		{
			name: "viewport",
			content: "width=device-width, initial-scale=1",
		},
		{
			title: pageTitle,
		},
		{
			name: "description",
			content: pageDescription,
		},

		// open graph
		{
			property: "og:title",
			content: ogTitle,
		},
		{
			property: "og:description",
			content: ogDescription,
		},
		{
			property: "og:type",
			content: ogType,
		},
		{
			property: "og:site_name",
			content: ogSiteName,
		},
		{
			property: "og:url",
			content: ogUrl,
		},
		{
			property: "og:image",
			content: ogImageUrl,
		},

		// x / twitter
		{
			name: "twitter:card",
			content: "summary_large_image",
		},
		{
			name: "twitter:url",
			content: ogUrl,
		},
		{
			name: "twitter:image",
			content: ogImageUrl,
		},
		{
			name: "twitter:title",
			content: ogTitle,
		},
		{
			name: "twitter:description",
			content: ogDescription,
		},
	];
};
