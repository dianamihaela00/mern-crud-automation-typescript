import { test, expect, request } from '@playwright/test';
import { APIutils } from '../../utils/APIutils';
import { allure } from "allure-playwright";

test.beforeAll(async () => {
  allure.suite("API test cases");
});

const validLoginPayload = {
    email: 'dianaAPI@test.com',
    password: 'testautomationAPI'
};

test('Valid login returns token and status 201', async ({ request: apiContext }) => {
    let token: string;
    let status: number;

    await test.step('1.Get login info', async () => {
        const apiUtils = new APIutils(apiContext, validLoginPayload);
        const response = await apiUtils.getTokenAndStatusCode();
        token = response.token;
        status = response.status;
    });

    await test.step('2.Check status code', async () => {
        expect(status).toBe(201);
    });

    await test.step('3.Check token', async () => {
        expect(token).toBeDefined();
        expect(typeof token).toBe('string');
    });
});
