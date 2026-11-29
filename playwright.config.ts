import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
import { environments } from './config/environments';

const environment = process.env.ENVIRONMENT || 'dev';

const environmentConfig =
  environments[environment as keyof typeof environments];

if (!environmentConfig) {
  throw new Error(`Invalid environment: ${environment}`);
}
process.env.BASE_URL = environmentConfig.baseURL;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 1,
  workers: process.env.CI ? 2 : 5,
  reporter: [['html'], ['list']],

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});