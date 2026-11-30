import path from "node:path";
import { fileURLToPath } from "node:url";

import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { type Config } from "@repo/types/payload-types";
import { buildConfig } from "payload";
import sharp from "sharp";

import { serverEnv } from "./config/env";
import { logger } from "./lib/logger";
import { Categories } from "./payload/collections/categories";
import { Documents } from "./payload/collections/documents";
import { Images } from "./payload/collections/images";
import { Projects } from "./payload/collections/projects";
import { Technologies } from "./payload/collections/technologies";
import { Users } from "./payload/collections/users";
import { dbAdapterConfig } from "./payload/config/postgres-adapter";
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
	collections: [Users, Images, Documents, Categories, Technologies, Projects],
	globals: [LandingPage],
	editor: lexicalEditor(),
	secret: serverEnv.PAYLOAD_SECRET,
	typescript: {
		outputFile: path.resolve(
			dirname,
			"../../../packages/types/src/payload-types.ts",
		),
		declare: false,
	},
	cors: [serverEnv.LANDING_UPSTREAM_URL],
	csrf: [serverEnv.LANDING_UPSTREAM_URL],
	db: dbAdapterConfig(serverEnv.POSTGRESS_CONNECTION_STRING),
	sharp,
	plugins: [],
	onInit: async (payload) => {
		if (serverEnv.SEED_DB) {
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
