import { test, expect } from '@playwright/test';
import { POManager } from "../../pageobjects/POManager";
import { allure } from "allure-playwright";

test.beforeAll(async () => {
    allure.suite("Login test cases");
});

test("Invalid Login", async ({ page }) => {
    const username = 'diana@test.com';
    const password = 'wrongpassword';
    const errorMessage = 'Login failed';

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
        expect(text).toBe(errorMessage);
    });
});
