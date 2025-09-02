import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {

    readonly page: Page;
    readonly loginContainer: Locator;
    readonly email : Locator;
    readonly password : Locator;
    readonly loginButton : Locator;

    constructor(page : Page) {
        this.page = page;
        this.loginContainer = this.page.locator(".login-container");
        this.email = this.page.locator("input[type='email']");
        this.password = this.page.locator("input[type='password']");
        this.loginButton = this.page.locator("button[type='submit']");
    }

    async goToLoginPage() {
        await this.page.goto('http://localhost:3000/');
    }

    async verifyLoginPageVisible() {
        await expect(this.loginContainer).toBeVisible();
    }

    async loginUser(username : string, password : string) {
        await this.email.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}