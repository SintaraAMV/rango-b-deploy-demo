import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: { browserName: 'chromium' },
  webServer: [
    {
      command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
      url: 'http://127.0.0.1:4173',
      reuseExistingServer: false,
      timeout: 30000,
    },
    {
      command: 'npm start',
      url: 'http://127.0.0.1:3100/health',
      env: { PORT: '3100' },
      reuseExistingServer: false,
      timeout: 30000,
    },
  ],
});
