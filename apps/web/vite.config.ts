import { devOrigin } from "@repo/constants";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";

import { getConfigEnv } from "./src/config/env/config-env.ts";

const config = defineConfig(({ mode }) => {
	const fullEnv = {
		...process.env,
		...loadEnv(mode, process.cwd(), ""),
	};

	const env = getConfigEnv(fullEnv);

	return {
		resolve: {
			tsconfigPaths: true,
		},
		plugins: [
			devtools(),
			nitro({ rollupConfig: { external: [/^@sentry\//] } }),
			tailwindcss(),
			tanstackStart(),
			viteReact(),
			babel({ presets: [reactCompilerPreset()] }),
		],
		server: {
			allowedHosts: [...devOrigin(env.UPSTREAM_DEV_URL)],
		},
	};
});

// const config = defineConfig({
// 	resolve: { tsconfigPaths: true },
// 	plugins: [
// 		devtools(),
// 		nitro({ rollupConfig: { external: [/^@sentry\//] } }),
// 		tailwindcss(),
// 		tanstackStart(),
// 		viteReact(),
// 		babel({ presets: [reactCompilerPreset()] }),
// 	],
// 	server: {
// 		allowedHosts: [...devOrigin(env.UPSTREAM_DEV_ORIGIN)],
// 	},
// });

export default config;
