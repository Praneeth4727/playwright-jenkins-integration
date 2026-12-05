import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',

    fullyParallel: true,

    retries: 0,

    reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }]
    ],

    use: {
        baseURL: 'https://rbg-qa.vercel.app/',
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
    }
});