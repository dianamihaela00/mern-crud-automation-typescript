import { test, expect, request } from '@playwright/test';
import { POManager } from '../../pageobjects/POManager';
import { APIutils } from '../../utils/APIutils';
import { allure } from "allure-playwright";

test.beforeAll(async () => {
    allure.suite("API test cases");
});

const validLoginPayload = {
    email: 'dianaAPI@test.com',
    password: 'testautomationAPI'
};

test('E2E CRUD test skip UI login using API', async ({ page, request: apiContext }) => {
    const entryName = "entryTest";
    const entryCreatedMessage = 'Entry created successfully';
    const newEntryName = "entryTest edited";
    const entryUpdatedMessage = "Entry updated successfully";
    const entryDeletedMessage = "Entry deleted successfully";

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const crudPage = poManager.getCRUDPage();
    const notificationPage = poManager.getNotificationsPage();

    await test.step('1.Skip the login using API', async () => {
        const apiUtils = new APIutils(apiContext, validLoginPayload);
        const { token, status } = await apiUtils.getTokenAndStatusCode();
        expect(status).toBe(201);
        expect(token).toBeDefined();
        await page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, token);
        await loginPage.goToLoginPage();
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

});
