import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  webServer: {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory build',
    stderr: 'ignore',
    url: 'http://127.0.0.1:4173'
  },
  use: { baseURL: 'http://127.0.0.1:4173', javaScriptEnabled: false },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'phone', use: { viewport: { width: 360, height: 800 }, isMobile: true } }
  ]
});
