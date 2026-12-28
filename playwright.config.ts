import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 3,
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: 'http://127.0.0.1:4327', browserName: 'chromium', channel: 'chromium', launchOptions: { args: ['--enable-gpu', '--ignore-gpu-blocklist'] } },
  webServer: { command: 'npm.cmd run preview -- --host 127.0.0.1 --port 4327 --strictPort', url: 'http://127.0.0.1:4327', reuseExistingServer: true },
})
