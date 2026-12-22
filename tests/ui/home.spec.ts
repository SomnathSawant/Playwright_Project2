import { test, expect } from '@playwright/test';
import {
    addTestMetadata,
    recordActualResult
} from '../../utils/reporting/test-metadata';

test.describe('Home Page UI Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    // TC_UI_001
    test('Verify home page loads successfully', async ({ page }, testInfo) => {
        addTestMetadata(testInfo, 'TC_UI_001',
            'Home page should load successfully and display its content.');

        await expect(page).toHaveURL(/shop\.qaautomationlabs\.com/);
        await expect(page.locator('body')).toBeVisible();

        recordActualResult(testInfo,
            `Home page loaded successfully. URL: ${page.url()}`);
    });

    // TC_UI_002
    test('Verify login email field is visible', async ({ page }, testInfo) => {
        addTestMetadata(testInfo, 'TC_UI_002',
            'Login email field should be visible.');

        await expect(page.getByTestId('login-email-input')).toBeVisible();

        recordActualResult(testInfo,
            'Login email field is visible.');
    });

    // TC_UI_003
    test('Verify login password field is visible', async ({ page }, testInfo) => {
        addTestMetadata(testInfo, 'TC_UI_003',
            'Login password field should be visible.');

        await expect(page.getByTestId('login-password-input')).toBeVisible();

        recordActualResult(testInfo,
            'Login password field is visible.');
    });

    // TC_UI_004
    test('Verify remember me checkbox is available', async ({ page }, testInfo) => {
        addTestMetadata(testInfo, 'TC_UI_004',
            'Remember me checkbox should be visible and unchecked initially.');

        const checkbox = page.getByTestId('login-remember-me');

        await expect(checkbox).toBeVisible();
        await expect(checkbox).not.toBeChecked();

        recordActualResult(testInfo,
            'Remember me checkbox is visible and initially unchecked.');
    });
});