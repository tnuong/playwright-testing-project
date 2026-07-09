import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
    testDir: './tests',

    fullyParallel: false,   // bắt buộc vì dùng global page singleton
    workers: 1,             // bắt buộc vì dùng global page singleton

    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,

    timeout: 60000,
    expect: {
        timeout: 15000,
    },

    use: {
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'on-first-retry',
        viewport: null,
    },

    reporter: [
        ['html'],
        ['list']
    ]
});