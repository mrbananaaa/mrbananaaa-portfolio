import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";

export const env = createEnv({
	server: {
		NODE_ENV: z
			.enum(["development", "production", "test"])
			.default("development"),

		// WARN: Development usage only
		PAYLOAD_ADMIN_EMAIL: z.email(),
		PAYLOAD_ADMIN_USERNAME: z.string(),
		PAYLOAD_ADMIN_PASSWORD: z.string(),
	},
	client: {
		// NEXT_PUBLIC_PUBLISHABLE_KEY: z.string().min(1),
	},
	// For Next.js >= 13.4.4, you only need to destructure client variables:
	experimental__runtimeEnv: {
		// NEXT_PUBLIC_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_PUBLISHABLE_KEY,
	},
});

export const isProd = env.NODE_ENV === "production";
