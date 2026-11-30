import { defineEnv } from "envin";

import { clientSchema, serverSchema, sharedSchema } from "../schema";

export default defineEnv({
	shared: sharedSchema,
	server: serverSchema,
	clientPrefix: "VITE_",
	client: clientSchema,
	env: process.env,
});
