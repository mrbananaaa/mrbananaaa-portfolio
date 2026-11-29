import { clientEnv } from "@/config/env/env";

// live preview base config
export const livePreviewCfg = () => {
	return {
		serverURL: clientEnv.VITE_UPSTREAM_URL,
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
