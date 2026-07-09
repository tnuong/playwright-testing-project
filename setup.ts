import { chromium, LaunchOptions, Page, ViewportSize, BrowserContext, Browser } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export let page: Page;
export let browserContext: BrowserContext;

interface PlaywrightEnvironment {
    page: Page | null;
    browser: Browser | null;
    browserContext: BrowserContext | null;
    browserContextOptions: any;
}

const playwrightEnv: PlaywrightEnvironment = {
    page: null,
    browser: null,
    browserContext: null,
    browserContextOptions: {}
};

export async function initPage(): Promise<PlaywrightEnvironment> {
    if (!playwrightEnv.page) {
        const viewPortSize: ViewportSize = { width: 1280, height: 800 };
        const launchOptions: LaunchOptions = {
            slowMo: 50,
            headless: process.env.HEADLESS === 'true'
        };

        const browser = await chromium.launch(launchOptions);

        playwrightEnv.browserContextOptions.viewport = viewPortSize;
        playwrightEnv.browserContextOptions.acceptDownloads = true;
        playwrightEnv.browserContextOptions.recordVideo = {
            dir: 'test-results/record-video/',
            size: { width: 1880, height: 900 }
        };

        const context = await browser.newContext(playwrightEnv.browserContextOptions);
        const newPage = await context.newPage();

        playwrightEnv.browser = browser;
        playwrightEnv.browserContext = context;
        playwrightEnv.page = newPage;

        page = newPage;
        browserContext = context;
    }
    return playwrightEnv;
}

export async function closePage(): Promise<void> {
    if (playwrightEnv.browser) {
        await playwrightEnv.browser.close();
        playwrightEnv.page = null;
        playwrightEnv.browserContext = null;
        playwrightEnv.browser = null;
    }
}