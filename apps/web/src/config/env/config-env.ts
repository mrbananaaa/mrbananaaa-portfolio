import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

const sharedSchema = {
	NODE_ENV: z
		.enum(["production", "development", "testing"])
		.default("development"),
	UPSTREAM_URL: z.httpUrl(),
};

const serverSchema = {
	UPSTREAM_DEV_URL: z.url(), // upstream dev url (allowing development server from this domain)

	CMS_INTERNAL_URL: z.url(), // cms internal url for payload sdk
};

const clientSchema = {
	VITE_SITE_PUBLIC_URL: z.url(),
};

export const getConfigEnv = (
	runtimeEnv: Record<string, string | undefined>,
) => {
	return createEnv({
		server: serverSchema,

		shared: sharedSchema,

		/**
		 * The prefix that client-side variables must have. This is enforced both at
		 * a type-level and at runtime.
		 */
		clientPrefix: "VITE_",
		client: clientSchema,

		runtimeEnv,
		emptyStringAsUndefined: true,

		skipValidation:
			typeof window !== "undefined" || process.env.NODE_ENV === "test",
	});
};
