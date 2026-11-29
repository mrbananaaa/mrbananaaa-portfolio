import { type ClientEnv } from "./env.types";
import { createClientEnv } from "./envin/env-client";

export const clientEnv = createClientEnv() satisfies ClientEnv;
