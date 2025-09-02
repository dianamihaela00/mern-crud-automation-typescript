import { Page, Locator } from "@playwright/test";

export class NotificationsPage {

    readonly page: Page;
    readonly notification: Locator;

    constructor(page: Page) {
        this.page = page;
        this.notification = this.page.locator(".custom-message");
    }

    async getNotificationText(): Promise<string | null> {
        await this.notification.waitFor({ state: "visible" });
        return this.notification.textContent();
    }

    async waitForNotificationToDisappear(): Promise<void> {
        await this.notification.waitFor({ state: "detached" });
    }
}