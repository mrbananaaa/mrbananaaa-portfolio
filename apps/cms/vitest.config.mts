import { loadEnv } from "vite"
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

const config = defineConfig(({ mode }) => {
  return {
    plugins: [tsconfigPaths(), react()],
    test: {
      environment: 'node',
      setupFiles: ['./vitest.setup.ts'],
      env: loadEnv(mode, process.cwd(),""),
      include: ['tests/int/**/*.int.spec.ts'],
    },
  }
})

export default config

// export default defineConfig({
//   plugins: [tsconfigPaths(), react()],
//   test: {
//     environment: 'node',
//     setupFiles: ['./vitest.setup.ts'],
//     include: ['tests/int/**/*.int.spec.ts'],
//   },
// })
