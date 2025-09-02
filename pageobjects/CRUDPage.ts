import { Page, Locator, expect } from "@playwright/test";

export class CRUDPage {

    readonly page: Page;
    readonly homeContainer: Locator;
    readonly createEntryField: Locator;
    readonly submitBtn: Locator;
    readonly todoItems: Locator;
    readonly todoEditField: Locator;

    constructor(page: Page) {
        this.page = page;
        this.homeContainer = this.page.locator(".home-container");
        this.createEntryField = this.page.getByPlaceholder("Create an entry");
        this.submitBtn = this.page.locator('.todo-form button[type="submit"]');
        this.todoItems = this.page.locator('.todo-item');
        this.todoEditField = this.page.locator('.todo-edit-input');
    }

    async verifyHomePageVisible() {
        await expect(this.homeContainer).toBeVisible();
    }

    async createNewEntry(value: string) {
        await this.createEntryField.fill(value);
        await expect(this.createEntryField).toHaveValue(value);
        await this.submitBtn.click();
    }

    async verifyEntryExistence(value: string): Promise<boolean> {
        //await this.page.waitForLoadState('networkidle');
        const itemsCount = await this.todoItems.count();

        for (let i = 0; i < itemsCount; i++) {
            const text = await this.todoItems.nth(i).locator('.todo-text').textContent();
            if (text?.trim() === value) {
                return true;
            }
        }

        return false;
    }

    async editSpecificEntry(value: string, newValue: string) {
        //await this.page.waitForLoadState('networkidle');
        const itemsCount = await this.todoItems.count();

        for (let i = 0; i < itemsCount; i++) {
            const item = this.todoItems.nth(i);
            const text = await item.locator('.todo-text').textContent();
            if (text?.trim() === value) {
                await item.locator('.todo-actions >> text=Edit').click();
                await expect(this.todoEditField).toBeVisible();
                await this.todoEditField.fill(newValue);
                await expect(this.todoEditField).toHaveValue(newValue);
                await item.locator('.todo-actions >> text=Save').click();
            }
        }
    }

    async deleteSpecificEntry(value: string) {
        //await this.page.waitForLoadState('networkidle');
        const itemsCount = await this.todoItems.count();

        for (let i = 0; i < itemsCount; i++) {
            const item = this.todoItems.nth(i);
            const text = await item.locator('.todo-text').textContent();
            if (text?.trim() === value) {
                await item.locator('.todo-actions >> text=Delete').click();
            }
        }
    }

}