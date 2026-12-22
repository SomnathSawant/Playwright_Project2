
import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
    readonly menuButton: Locator;
    readonly homeLink: Locator;
    readonly shopLink: Locator;
    readonly apiLink: Locator;
    readonly testingLink: Locator;
    readonly registerLink: Locator;

    constructor(page: Page) {
        super(page);

        this.menuButton = page.getByRole('button', {
            name: 'Toggle navigation'
        });

        this.homeLink = page.getByRole('link', {
            name: 'Home',
            exact: true
        });

        this.shopLink = page.getByRole('link', {
            name: 'Shop',
            exact: true
        });

        this.apiLink = page.getByRole('link', {
            name: 'API',
            exact: true
        });

        this.testingLink = page.getByRole('link', {
            name: 'Testing',
            exact: true
        });

        this.registerLink = page.getByRole('link', {
            name: 'Register Here',
            exact: true
        });
    }

    async openHomePage(): Promise<void> {
        await this.navigate('/');
    }

    async openNavigationMenu(): Promise<void> {
        if (!(await this.homeLink.isVisible())) {
            await this.menuButton.click();
        }
    }

    async openShop(): Promise<void> {
        await this.openNavigationMenu();
        await this.shopLink.click();
    }

    async openAPI(): Promise<void> {
        await this.openNavigationMenu();
        await this.apiLink.click();
    }

    async openTesting(): Promise<void> {
        await this.openNavigationMenu();
        await this.testingLink.click();
    }

    async openRegistration(): Promise<void> {
        await this.registerLink.click();
    }
}
