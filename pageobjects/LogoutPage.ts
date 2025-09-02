import { Page, Locator } from "@playwright/test";

export class LogoutPage {

    readonly page: Page;
    readonly logoutButton : Locator;

    constructor(page : Page) {
        this.page = page;
        this.logoutButton = this.page.locator(".logout-button");
    }

    async logoutUser() {
        await this.logoutButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}