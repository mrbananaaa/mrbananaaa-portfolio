import { z } from "zod";

export const sharedSchema = {
	NODE_ENV: z.enum(["production", "development", "test"]),
	PAYLOAD_UPSTREAM_URL: z.url(),
};

export const serverSchema = {
	PORT: z
		.string()
		.regex(/^\d+$/, { error: "Port must contain only digits" })
		.transform(Number)
		.pipe(z.number().int().min(1).max(65535)),
	HOST: z.string(),
	UPSTREAM_DEV_URL: z.url(),
};

export const clientSchema = {
	VITE_UPSTREAM_URL: z.url(),
	VITE_SITE_URL: z.url().default("https://mrbananaaa.vercel.app"),
};
