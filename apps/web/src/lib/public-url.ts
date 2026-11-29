export const absolutePublicUrl = (value: string, publicSiteUrl: string) => {
	const publicOrigin = new URL(publicSiteUrl).origin;

	return new URL(value, `${publicOrigin}/`).toString();
};
