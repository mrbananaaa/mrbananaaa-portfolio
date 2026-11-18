import { getConfigEnv } from "./config-env";

// TODO: Rewrite the way you parse env. check readme on Rewrite env

export const env = getConfigEnv({ ...process.env, ...import.meta.env });
