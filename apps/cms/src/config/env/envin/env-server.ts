import { defineEnv } from "envin";

import { serverSchema, sharedSchema } from "../schema";

type EnvSource = Record<string, string | undefined>;

export const createServerEnv = (source?: EnvSource) =>
	defineEnv({
		shared: sharedSchema,
		server: serverSchema,
		env: source ?? process.env,
	});
