import { type ServerEnv } from "./env.types";
import { createServerEnv } from "./envin/env-server";

export const serverEnv = createServerEnv() satisfies ServerEnv;

export const isProd = process.env.NODE_ENV === "production";
