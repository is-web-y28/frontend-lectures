import { defineConfig } from '@playwright/test'

const baseURL = 'http://localhost:4173'

export default defineConfig({
  testDir: './testing',
  testMatch: '**/*.pw.ts',
  outputDir: './node_modules/.cache/lecture-13-results',
  snapshotDir: './node_modules/.cache/lecture-13-snapshots',
  use: { baseURL },
  webServer: {
    command: 'npm run dev -- --host localhost --port 4173 --strictPort',
    url: baseURL,
  },
})
