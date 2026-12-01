import { z } from "zod";

export const sharedSchema = {
	NODE_ENV: z.enum(["production", "development", "test"]),
	LANDING_UPSTREAM_URL: z.url(),
	SITE_UPSTREAM_URL: z.url(),
};

export const serverSchema = {
	PORT: z
		.string()
		.regex(/^\d+$/, { error: "Port must contain only digits" })
		.transform(Number)
		.pipe(z.number().int().min(1).max(65535)),
	HOST: z.string(),
	UPSTREAM_DEV_URL: z.url(),

	// INFO: payload required env
	DATABASE_URL: z.url().default("file:./.db"),
	PAYLOAD_SECRET: z.base64(),
	PAYLOAD_ADMIN_EMAIL: z.email(),
	PAYLOAD_ADMIN_USERNAME: z.string(),
	PAYLOAD_ADMIN_PASSWORD: z.string(),

	POSTGRESS_CONNECTION_STRING: z.url(),

	S3_ACCESS_KEY_ID: z.base64(),
	S3_SECRET: z.base64(),
	S3_BUCKET: z.string(),
	S3_ENDPOINT: z.url(),
	S3_PUBLIC_DOMAIN_URL: z.url(),
	S3_PUBLIC_DEV_URL: z.url(),

	EMAIL_FROM_ADDRESS: z.email(),
	EMAIL_FROM_NAME: z.string(),
	RESEND_API_KEY: z.string(),

	// INFO: flag
	SEED_DB: z.stringbool().default(false),
	STANDALONE_BUILD: z.stringbool().default(false),
};
