import { z } from "zod";

export const sharedSchema = {
	NODE_ENV: z.enum(["production", "development", "test"]),
	LANDING_UPSTREAM_URL: z.url(),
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
	DATABASE_URL: z.url(),
	PAYLOAD_SECRET: z.base64(),
	PAYLOAD_ADMIN_EMAIL: z.email(),
	PAYLOAD_ADMIN_USERNAME: z.string(),
	PAYLOAD_ADMIN_PASSWORD: z.string(),

	// INFO: flag
	SEED_DB: z.stringbool().default(false),
	STANDALONE_BUILD: z.stringbool().default(false),
};
