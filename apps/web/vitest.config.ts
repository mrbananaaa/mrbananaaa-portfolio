import { loadEnv } from "vite"
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const config = defineConfig(({mode}) => {
  return {
    plugins: [react()],
    resolve: {
      tsconfigPaths: true,
    },
    test: {
      environment: "jsdom",
      env: loadEnv(mode, process.cwd(),""),
      include: ["src/**/*.test.{ts,tsx}"]
    }
  }
})

export default config
