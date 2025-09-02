import { test, expect, request } from '@playwright/test';
import { APIutils } from '../../utils/APIutils';
import { allure } from "allure-playwright";

test.beforeAll(async () => {
    allure.suite("API test cases");
});

const invalidLoginPayload = {
    email: 'dianaAPI@test.com',
    password: 'wrongpassword'
};

test('Invalid login returns status 400', async ({ request: apiContext }) => {
    let token: string;
    let status: number;
    let loginResponseJson: string;

    await test.step('1.Get login info', async () => {
        const apiUtils = new APIutils(apiContext, invalidLoginPayload);
        const response = await apiUtils.getTokenAndStatusCode();
        token = response.token;
        status = response.status;
        loginResponseJson = response.loginResponseJson;
    });

    await test.step('2.Check status code', async () => {
        expect(status).toBe(400);
    });

    await test.step('3.Check token', async () => {
        expect(token).toBeUndefined();
    });

    await test.step('4.Check response message', async () => {
        expect(loginResponseJson).toContain('Incorrect password');
    });
});
