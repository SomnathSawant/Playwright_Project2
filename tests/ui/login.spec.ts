import { test, expect } from '../../fixtures/test-fixtures';
import {
    addTestMetadata,
    recordActualResult
} from '../../utils/reporting/test-metadata';

test.describe('Login Functionality Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/', {
            waitUntil: 'domcontentloaded'
        });

        await expect(page.getByTestId('login-email-input'))
            .toBeVisible({ timeout: 20000 });
    });

    // TC_UI_005
    test('Verify login with valid demo credentials', async ({
        page,
        userData
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_005',
            'User should log in successfully with valid credentials.'
        );

        await page.getByTestId('login-email-input')
            .fill(userData.validUser.email);

        await page.getByTestId('login-password-input')
            .fill(userData.validUser.password);

        await page.getByTestId('login-submit-btn').click();

        // First verify that the application navigated to the shop.
        await expect(page).toHaveURL(/shop\.php/, {
            timeout: 20000
        });

        // Then verify that the shop home breadcrumb is visible.
        await expect(page.getByTestId('breadcrumb-home'))
            .toBeVisible({ timeout: 15000 });

        recordActualResult(
            testInfo,
            'Login successful. Shop URL and home breadcrumb are visible.'
        );
    });

    // TC_UI_006
    test('Verify login with invalid credentials', async ({
        page,
        userData
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_006',
            'Invalid credentials should be rejected and the login form should remain available.'
        );

        await page.getByTestId('login-email-input')
            .fill(userData.invalidUser.email);

        await page.getByTestId('login-password-input')
            .fill(userData.invalidUser.password);

        await page.getByTestId('login-submit-btn').click();

        await expect(page.getByTestId('login-submit-btn'))
            .toBeVisible();

        await expect(page.getByTestId('login-email-input'))
            .toBeVisible();

        await expect(page).not.toHaveURL(/shop\.php/);

        recordActualResult(
            testInfo,
            'Invalid login was rejected. Login form remains visible.'
        );
    });

    // TC_UI_007
    test('Verify email field validation', async ({ page }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_007',
            'Submitting an empty email field should display Please enter your email.'
        );

        await page.getByTestId('login-submit-btn').click();

        await expect(page.getByTestId('login-email-error'))
            .toContainText('Please enter your email.');

        recordActualResult(
            testInfo,
            'Email validation message displayed: Please enter your email.'
        );
    });

    // TC_UI_008
    test('Verify password field validation', async ({
        page,
        userData
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_008',
            'Submitting without a password should display Please enter your password.'
        );

        await page.getByTestId('login-email-input')
            .fill(userData.validUser.email);

        await page.getByTestId('login-submit-btn').click();

        await expect(page.getByTestId('login-password-error'))
            .toContainText('Please enter your password.');

        recordActualResult(
            testInfo,
            'Password validation message displayed: Please enter your password.'
        );
    });

    // TC_UI_009
    test('Verify remember me checkbox can be selected', async ({
        page
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_009',
            'Remember me checkbox should support selecting and unselecting.'
        );

        const rememberMe = page.getByTestId('login-remember-me');

        await rememberMe.check();
        await expect(rememberMe).toBeChecked();

        await rememberMe.uncheck();
        await expect(rememberMe).not.toBeChecked();

        recordActualResult(
            testInfo,
            'Remember me checkbox was selected and subsequently unselected successfully.'
        );
    });
});