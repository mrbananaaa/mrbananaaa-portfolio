import path from "node:path";
import { fileURLToPath } from "node:url";

import { withPayload } from "@payloadcms/next/withPayload";
import { ALLOWED_DEV_ORIGINS } from "@repo/constants";
import { type NextConfig } from "next";

const __filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(__filename);

const railwayDevOrigin = process.env.RAILWAY_DEV_ORIGIN ?? "";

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
	allowedDevOrigins: [...ALLOWED_DEV_ORIGINS, railwayDevOrigin],
	basePath: "/cms",
	redirects: async () => {
		return [
			// {
			// 	source: "/",
			// 	destination: "/cms",
			// 	permanent: true,
			// 	basePath: false,
			// },
		];
	},
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
