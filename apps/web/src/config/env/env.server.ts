import { type ClientEnv, type ServerEnv } from "./env.types";
import { createServerEnv } from "./envin/env-server";

export const serverEnv = createServerEnv() satisfies ServerEnv & ClientEnv;
