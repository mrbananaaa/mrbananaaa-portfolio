import { sdk } from "@/lib/cms/sdk.server";

export async function findLandingGlobal() {
	return sdk.findGlobal({ slug: "landing-page", depth: 2 });
}
