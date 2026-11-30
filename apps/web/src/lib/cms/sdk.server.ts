import { PayloadSDK } from "@payloadcms/sdk";
// biome-ignore lint/style/useImportType: incase of something wrong if the bundler checking the whole things when using inline type import
import type { Config } from "@repo/types/payload-types";

import { serverEnv } from "@/config/env/env.server";

export const sdk = new PayloadSDK<Config>({
	baseURL: `${serverEnv.PAYLOAD_UPSTREAM_URL}/api`,
});
