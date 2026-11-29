import { defineEnv } from "envin";

import { type ClientEnv } from "../env.types";
import { clientSchema, sharedSchema } from "../schema";

type EnvSource = Record<string, string | undefined>;

export const createClientEnv = (source?: EnvSource) => {
	const defaultViteEnv = {
		...import.meta.env,
		NODE_ENV: import.meta.env.MODE,
		PAYLOAD_UPSTREAM_URL: import.meta.env.PAYLOAD_UPSTREAM_URL,
	};

	return defineEnv({
		shared: sharedSchema,
		clientPrefix: "VITE_",
		client: clientSchema,
		env: source ?? defaultViteEnv,
	});
};

export const clientEnv = createClientEnv() satisfies ClientEnv;
