
import { defineConfig, devices } from '@playwright/test';
import { config } from './config/config-environment';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 2 : 1,

    timeout: 30 * 1000,

    expect: {
        timeout: 10 * 1000
    },

    reporter: [
    ['list'],
    [
        'html',
        {
            outputFolder: 'reports/html',
            open: 'never'
        }
    ],
    ['./reporters/excel-reporter.ts']
],

    outputDir: 'test-results',

    use: {
        baseURL: config.baseURL,
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
        actionTimeout: 15 * 1000,
        navigationTimeout: 20 * 1000
    },

    projects: [

        {
            name: 'chromium',
            testIgnore: '**/auth.setup.spec.ts',
            use: {
                ...devices['Desktop Chrome']
            }
        },

        {
            name: 'firefox',
            testIgnore: '**/auth.setup.spec.ts',
            use: {
                ...devices['Desktop Firefox']
            }
        },

        {
            name: 'webkit',
            testIgnore: '**/auth.setup.spec.ts',
            use: {
                ...devices['Desktop Safari']
            }
        }
    ]
});
