import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  workers: 3,
  retries: 0,
  testDir: './integration-tests',
  fullyParallel: true,
  forbidOnly: true,
  reporter: 'html',
  expect: { timeout: 15000 },

  use: {
    trace: 'retain-on-failure',
    headless: false,
    baseURL: 'http://localhost:3000',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
})
