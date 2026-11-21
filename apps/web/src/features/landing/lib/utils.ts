import { type LandingPage } from "@repo/types/payload-types";

/**
 * Get the social links from the landing page globals from -
 * the Payload cms. Then stripout the null or undefined value
 * to get the fully typed SocialLink[]
 *
 * @param landingPageData
 * @returns SocialLink[]
 */
export const filterSocialLinks = (landingPageData?: LandingPage) => {
	return (landingPageData?.["social-link"]?.links ?? []).flatMap((item, i) => {
		if (!item?.label || !item?.url) {
			return [];
		}

		return [
			{
				label: item.label,
				url: item.url,
				// Only include 'id' if it is a valid string
				...(item.id ? { id: item.id } : { id: `${i}` }),
			},
		];
	});
};
