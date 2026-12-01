import path from "node:path";
import { fileURLToPath } from "node:url";

import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { type Config } from "@repo/types/payload-types";
import { buildConfig } from "payload";
import sharp from "sharp";

import { isProd, serverEnv } from "./config/env";
import { logger } from "./lib/logger";
import { Categories } from "./payload/collections/categories";
import { Documents } from "./payload/collections/documents";
import { Images } from "./payload/collections/images";
import { Projects } from "./payload/collections/projects";
import { Technologies } from "./payload/collections/technologies";
import { Users } from "./payload/collections/users";
import { dbAdapterConfig } from "./payload/config/postgres-adapter";
import { emailAdapterConfig } from "./payload/config/resend-adapter";
import { storageAdapterConfig } from "./payload/config/s3-adapter";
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
	cors: [serverEnv.LANDING_UPSTREAM_URL, serverEnv.SITE_UPSTREAM_URL],
	csrf: [serverEnv.LANDING_UPSTREAM_URL, serverEnv.SITE_UPSTREAM_URL],
	email: emailAdapterConfig({
		defaultFromAddress: serverEnv.EMAIL_FROM_ADDRESS,
		defaultFromName: serverEnv.EMAIL_FROM_NAME,
		apiKey: serverEnv.RESEND_API_KEY,
	}),
	db: dbAdapterConfig(serverEnv.POSTGRESS_CONNECTION_STRING),
	sharp,
	plugins: [
		storageAdapterConfig({
			storageUrl: isProd
				? serverEnv.S3_PUBLIC_DOMAIN_URL
				: serverEnv.S3_PUBLIC_DEV_URL,
			s3Bucket: serverEnv.S3_BUCKET,
			s3accessKeyId: serverEnv.S3_ACCESS_KEY_ID,
			s3secretAccessKey: serverEnv.S3_SECRET,
			s3Endpoint: serverEnv.S3_ENDPOINT,
		}),
	],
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
