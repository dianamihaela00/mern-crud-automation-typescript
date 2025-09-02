import { test, expect } from '@playwright/test';
import { POManager } from "../../pageobjects/POManager";
import { allure } from "allure-playwright";

test.beforeAll(async () => {
    allure.suite("Login test cases");
});

test("Fail on purpose", async ({ page }) => {
    const username = 'diana@test.com';
    const password = 'wrongpassword';
    const successMessage = 'User logged in successfully';

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const notificationPage = poManager.getNotificationsPage();

    await test.step('1.Login the user', async () => {
        await loginPage.goToLoginPage();
        await loginPage.verifyLoginPageVisible();
        await loginPage.loginUser(username, password);
    });

    await test.step('2.Check notification', async () => {
        const text = await notificationPage.getNotificationText();
        expect(text).toBe(successMessage);
    });
});
