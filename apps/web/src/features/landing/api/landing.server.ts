import { sdk } from "@/lib/cms";

export async function findLandingGlobal() {
	return sdk.findGlobal({ slug: "landing-page", depth: 2 });
}
