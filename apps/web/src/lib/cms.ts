import { PayloadSDK } from "@payloadcms/sdk";
// biome-ignore lint/style/useImportType: incase of something wrong if the bundler checking the whole things when using inline type import
import type { Config } from "@repo/types/payload-types";

import { env } from "@/config/env";

// The payload cms sdk
export const sdk = new PayloadSDK<Config>({
	baseURL: `${env.CMS_INTERNAL_URL}/api`,
});

// live preview base config
export const livePreviewCfg = () => {
	return {
		serverURL: env.VITE_SITE_PUBLIC_URL,
		apiRoute: "/cms/api",
	};
};

// DIY type safeguard

/**
 * Type guard to check if a Payload Upload/Relationship field is fully populated.
 */
export function isPopupulated<T extends object>(
	value: number | string | T | null | undefined,
) {
	return typeof value === "object" && value !== null && "id" in value;
}
