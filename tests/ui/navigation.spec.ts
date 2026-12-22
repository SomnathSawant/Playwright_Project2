import { test, expect } from '../../fixtures/test-fixtures';
import {
    addTestMetadata,
    recordActualResult
} from '../../utils/reporting/test-metadata';

test.describe('Navigation and Logout Tests', () => {

    test.beforeEach(async ({ page, userData }) => {
        await page.goto('/', {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        });

        await expect(page.getByTestId('login-email-input'))
            .toBeVisible({ timeout: 20000 });

        await page.getByTestId('login-email-input')
            .fill(userData.validUser.email);

        await page.getByTestId('login-password-input')
            .fill(userData.validUser.password);

        await page.getByTestId('login-submit-btn').click();

        // Confirm actual navigation before checking shop elements.
        await expect(page).toHaveURL(/shop\.php/, {
            timeout: 20000
        });

        await expect(page.getByTestId('breadcrumb-home'))
            .toBeVisible({ timeout: 15000 });
    });

    // TC_UI_013
    test('Verify breadcrumb home navigation', async ({ page }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_013',
            'Clicking the home breadcrumb should navigate to the shop home content.'
        );

        await page.getByTestId('breadcrumb-home').click();

        await expect(page.getByTestId('shop-now-electronics'))
            .toBeVisible({ timeout: 15000 });

        recordActualResult(
            testInfo,
            'Home breadcrumb navigation completed. Electronics shop category is visible.'
        );
    });

    // TC_UI_014
    test('Verify navigation menu displays logout option', async ({
        page
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_014',
            'Navigation menu should display the Logout button.'
        );

        await page.getByTestId('navbar-toggler').click();

        await expect(page.getByTestId('header-logout-btn'))
            .toBeVisible();

        recordActualResult(
            testInfo,
            'Navigation menu opened and Logout button is visible.'
        );
    });

    // TC_UI_015
    test('Verify logout functionality - known application defect', async ({
        page
    }, testInfo) => {
        test.fail(
            true,
            'Known application defect: Logout click does not clear login state.'
        );

        addTestMetadata(
            testInfo,
            'TC_UI_015',
            'Clicking Logout should clear the isLoggedIn value from local storage.'
        );

        await page.getByTestId('navbar-toggler').click();

        const logoutButton = page.getByTestId('header-logout-btn');

        await expect(logoutButton).toBeVisible();
        await logoutButton.click();

        await expect.poll(async () => {
            return page.evaluate(
                () => localStorage.getItem('isLoggedIn')
            );
        }).toBe('false');

        recordActualResult(
            testInfo,
            'Logout cleared the login status.'
        );
    });
});