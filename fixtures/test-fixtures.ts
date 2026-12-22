
import {
    test as base,
    expect,
    Page
} from '@playwright/test';

import { TestDataReader } from '../utils/test-data-reader';

import type {
    UserTestData,
    ProductTestData
} from '../types/test-data.types';

import { SessionManager } from '../utils/session/session-manager';

import { SessionRenewalService } from '../utils/session/session-renewal-service';

import path from 'path';

type FrameworkFixtures = {
    userData: UserTestData;
    productData: ProductTestData;
    authenticatedPage: Page;
};

const authFile = path.resolve(
    process.cwd(),
    'session',
    'storage',
    'auth.json'
);

export const test = base.extend<FrameworkFixtures>({

    userData: async ({}, use) => {
        const data = TestDataReader.readJson<UserTestData>(
            'users/users.json'
        );

        await use(data);
    },

    productData: async ({}, use) => {
        const data = TestDataReader.readJson<ProductTestData>(
            'products/products.json'
        );

        await use(data);
    },

    authenticatedPage: async (
        { browser, baseURL, userData },
        use
    ) => {

        if (!baseURL) {
            throw new Error(
                'baseURL is required for authenticated session.'
            );
        }

        const context =
            await SessionManager.prepareSessionWithResource(
                authFile,

                async () => {
                    await SessionRenewalService.renewSession(
                        browser,
                        baseURL,
                        {
                            email: userData.validUser.email,
                            password: userData.validUser.password
                        }
                    );
                },

                true,

                async () => {
                    return browser.newContext({
                        baseURL,
                        storageState: authFile
                    });
                }
            );

        try {
            const page = await context.newPage();

            await use(page);

        } finally {
            await context.close();
        }
    }
});

export { expect };
