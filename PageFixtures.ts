import { test as base } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";

export type TestOptions = {
    loggedInAsStandardUser: string,
    setupPage: string
}

export const test = base.extend<TestOptions>({
    loggedInAsStandardUser: async({page}, use) => {
        const loginPage: LoginPage = new LoginPage(page);
        await loginPage.login(process.env.STANDARD_USER_USERNAME ?? "", process.env.STANDARD_USER_PASSWORD ?? "")
        await use("");
    },

    setupPage: async({page}, use) => {
        await page.goto("/");
        await use("");
    }

})