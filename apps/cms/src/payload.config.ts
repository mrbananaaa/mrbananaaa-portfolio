import path from "node:path";
import { fileURLToPath } from "node:url";

import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { type Config } from "@repo/types/payload-types";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Media } from "./collections/Media";
import { env } from "./env";
import { logger } from "./lib/logger";
import { Images } from "./payload/collections/images";
import { Users } from "./payload/collections/users";
import { LandingPage } from "./payload/globals/landing";
import { seed } from "./seed";

declare module "payload" {
	export interface GeneratedTypes extends Config {}
}

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
	admin: {
		user: Users.slug,
		importMap: {
			baseDir: path.resolve(dirname),
		},
	},
	collections: [Users, Media, Images],
	globals: [LandingPage],
	editor: lexicalEditor(),
	secret: process.env.PAYLOAD_SECRET || "",
	typescript: {
		outputFile: path.resolve(
			dirname,
			"../../../packages/types/src/payload-types.ts",
		),
		declare: false,
	},
	// WARN: NEED TO CHANGE
	cors: ["https://dev.banana.com"],
	csrf: ["https://dev.banana.com"],
	db: sqliteAdapter({
		client: {
			url: process.env.DATABASE_URL || "",
		},
	}),
	sharp,
	plugins: [],
	onInit: async (payload) => {
		if (env.NODE_ENV !== "production") {
			try {
				await seed(payload);
			} catch (e) {
				payload.logger.error({
					e,
					msg: "Fatal error during Payload onInit. Exiting...",
				});
				process.exit(1);
			}
		}
	},
	logger,
});
