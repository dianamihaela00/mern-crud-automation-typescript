import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { CRUDPage } from './CRUDPage';
import { NotificationsPage } from './NotificationsPage';
import { LogoutPage } from './LogoutPage'; 

export class POManager {

    readonly page: Page;
    readonly loginPage: LoginPage;
    readonly crudPage: CRUDPage;
    readonly notificationsPage: NotificationsPage;
    readonly logoutPage: LogoutPage;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.crudPage = new CRUDPage(page);
        this.notificationsPage = new NotificationsPage(page);
        this.logoutPage = new LogoutPage(page);
  }

    getLoginPage() {
        return this.loginPage;
    }

    getCRUDPage() {
        return this.crudPage;
    }

    getNotificationsPage() {
        return this.notificationsPage;
    }

    getLogoutPage() {
        return this.logoutPage;
    }
}