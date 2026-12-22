
import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly autofillButton: Locator;
    readonly registerLink: Locator;

    constructor(page: Page) {
        super(page);

        this.emailInput = page.getByPlaceholder('Email', {
            exact: true
        });

        this.passwordInput = page.getByPlaceholder('Password', {
            exact: true
        });

        this.loginButton = page.getByRole('button', {
            name: 'Login',
            exact: true
        });

        this.autofillButton = page.getByRole('button', {
            name: 'Autofill demo credentials'
        });

        this.registerLink = page.getByRole('link', {
            name: 'Register Here',
            exact: true
        });
    }

    async openLoginPage(): Promise<void> {
        await this.navigate('/');
    }

    async enterEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    async login(email: string, password: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async autofillDemoCredentials(): Promise<void> {
        await this.autofillButton.click();
    }

    async isLoginSuccessful(): Promise<boolean> {
        return this.page.url().includes('/shop.php');
    }
}
