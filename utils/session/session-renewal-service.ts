
import { Browser } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from '../../pages/login.page';

interface LoginCredentials {
    email: string;
    password: string;
}

export class SessionRenewalService {
    private static readonly authFile = path.resolve(
        process.cwd(),
        'session',
        'storage',
        'auth.json'
    );

    static async renewSession(
        browser: Browser,
        baseURL: string,
        credentials: LoginCredentials
    ): Promise<void> {

        fs.mkdirSync(
            path.dirname(this.authFile),
            { recursive: true }
        );

        const context = await browser.newContext({
            baseURL
        });

        try {
            const page = await context.newPage();

            const loginPage = new LoginPage(page);

            await loginPage.openLoginPage();

            await loginPage.login(
                credentials.email,
                credentials.password
            );

            await page.waitForURL(/shop\.php/);

            await context.storageState({
                path: this.authFile
            });

            console.log('Authentication session renewed.');

        } finally {
            await context.close();
        }
    }
}
