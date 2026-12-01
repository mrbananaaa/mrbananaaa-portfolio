import path from "node:path";
import { fileURLToPath } from "node:url";

import { withPayload } from "@payloadcms/next/withPayload";
import { devOrigin } from "@repo/constants";
import { type NextConfig } from "next";

import { isProd, serverEnv } from "@/config/env";

const __filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(__filename);

const nextConfig: NextConfig = {
	images: {
		localPatterns: [
			{
				pathname: "/api/media/file/**",
			},
		],
	},
	webpack: (webpackConfig) => {
		webpackConfig.resolve.extensionAlias = {
			".cjs": [".cts", ".cjs"],
			".js": [".ts", ".tsx", ".js", ".jsx"],
			".mjs": [".mts", ".mjs"],
		};

		return webpackConfig;
	},
	turbopack: {
		root: path.resolve(dirname, "../../"),
	},
	basePath: isProd ? undefined : "/cms",
	allowedDevOrigins: [...devOrigin()],
	output: serverEnv.STANDALONE_BUILD ? "standalone" : undefined,
	outputFileTracingRoot: path.resolve(__dirname, "../../"),
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
