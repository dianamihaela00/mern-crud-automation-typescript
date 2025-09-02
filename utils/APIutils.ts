export class APIutils {

    apiContext: any;
    loginPayload: any;

    constructor(apiContext: any, loginPayload: any) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getTokenAndStatusCode() {
        const loginResponse = await this.apiContext.post('http://localhost:3001/api/auth/login', {
            data: this.loginPayload
        });

        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;

        return {
            loginResponseJson,
            token,
            status: loginResponse.status()
        };
    }
}
