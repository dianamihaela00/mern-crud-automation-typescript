import { test, expect } from '@playwright/test';
import { POManager } from '../../pageobjects/POManager';
import { allure } from "allure-playwright";


test.beforeAll(async () => {
    allure.suite("CRUD test cases");
});

test('E2E CRUD test', async ({ page }) => {
    const username = 'diana2@test.com';
    const password = 'testautomation2';
    const entryName = "entryTest";
    const entryCreatedMessage = 'Entry created successfully';
    const newEntryName = "entryTest edited";
    const entryUpdatedMessage = "Entry updated successfully";
    const entryDeletedMessage = "Entry deleted successfully";

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const crudPage = poManager.getCRUDPage();
    const notificationPage = poManager.getNotificationsPage();
    const logoutPage = poManager.getLogoutPage();

    await test.step('1.Login', async () => {
        await loginPage.goToLoginPage();
        await loginPage.verifyLoginPageVisible();
        await loginPage.loginUser(username, password);
        await crudPage.verifyHomePageVisible();
    });

    await test.step('2.Create new entry', async () => {
        await crudPage.createNewEntry(entryName);
        const createdText = await notificationPage.getNotificationText();
        expect(createdText).toBe(entryCreatedMessage);
        await notificationPage.waitForNotificationToDisappear();
    });

    await test.step('3.Verify entry exists', async () => {
        const isEntryPresent = await crudPage.verifyEntryExistence(entryName);
        expect(isEntryPresent).toBe(true);
    });

    await test.step('4.Update entry', async () => {
        await crudPage.editSpecificEntry(entryName, newEntryName);
        const updateText = await notificationPage.getNotificationText();
        expect(updateText).toBe(entryUpdatedMessage);
        await notificationPage.waitForNotificationToDisappear();
    });

    await test.step('5.Delete entry', async () => {
        await crudPage.deleteSpecificEntry(newEntryName);
        const deleteText = await notificationPage.getNotificationText();
        expect(deleteText).toBe(entryDeletedMessage);
        await notificationPage.waitForNotificationToDisappear();
    });

    await test.step('6.Logout', async () => {
        await logoutPage.logoutUser();
        await loginPage.verifyLoginPageVisible();
    });
});
