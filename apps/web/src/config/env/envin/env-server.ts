import { defineEnv } from "envin";

import { clientSchema, serverSchema, sharedSchema } from "../schema.ts";

type EnvSource = Record<string, string | undefined>;

export const createServerEnv = (source?: EnvSource) =>
	defineEnv({
		shared: sharedSchema,
		server: serverSchema,
		clientPrefix: "VITE_",
		client: clientSchema,
		env: source ?? process.env,
	});
