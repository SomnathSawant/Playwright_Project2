import { test, expect } from '../../fixtures/test-fixtures';
import {
    addTestMetadata,
    recordActualResult
} from '../../utils/reporting/test-metadata';

test.describe('Product UI Tests', () => {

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

        await expect(page).toHaveURL(/shop\.php/, {
            timeout: 20000
        });

        await expect(page.getByTestId('breadcrumb-home'))
            .toBeVisible({ timeout: 15000 });

        await page.getByTestId('breadcrumb-home').click();

        await expect(page.getByTestId('shop-now-electronics'))
            .toBeVisible({ timeout: 15000 });

        await page.getByTestId('shop-now-electronics').click();

        await expect(page.getByTestId('add-to-cart-61'))
            .toBeVisible({ timeout: 15000 });
    });

    // TC_UI_010
    test('Verify electronics shop navigation', async ({
        page
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_010',
            'Electronics shop should open and display the product Add to Cart control.'
        );

        await expect(page.getByTestId('add-to-cart-61'))
            .toBeVisible();

        recordActualResult(
            testInfo,
            'Electronics product page is displayed and Add to Cart control is visible.'
        );
    });

    // TC_UI_011
    test('Verify product image is clickable', async ({
        page
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_011',
            'Product image should be visible and accept a click interaction.'
        );

        const productImage = page.getByTestId('product-image-61');

        await expect(productImage).toBeVisible();

        await productImage.click();

        await expect(productImage).toBeVisible();

        recordActualResult(
            testInfo,
            'Product image was visible, accepted the click, and remained visible.'
        );
    });

    // TC_UI_012
    test('Verify add to cart action', async ({
        page
    }, testInfo) => {
        addTestMetadata(
            testInfo,
            'TC_UI_012',
            'Add to Cart control should be visible and accept a click interaction.'
        );

        const addToCartButton = page.getByTestId('add-to-cart-61');

        await expect(addToCartButton).toBeVisible();

        await addToCartButton.click();

        await expect(addToCartButton).toBeVisible();

        recordActualResult(
            testInfo,
            'Add to Cart button accepted the click and remained visible. Cart contents were not independently verified.'
        );
    });
});