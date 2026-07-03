import { expect } from "@playwright/test";
import { test } from "../PageFixtures";
import { LoginPage } from "../pages/LoginPage";
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

// Global variables
let loginPage: LoginPage;


test.beforeEach(async ({page, setupPage}) => {
        loginPage = new LoginPage(page);
})


test("@Happy Logging in with correct details with standard_user should navigate to inventory page", async ({page}) => {
        
        await loginPage.login(process.env.STANDARD_USER_USERNAME ?? "", process.env.STANDARD_USER_PASSWORD ?? "")

        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    
});

test("@Sad Attempting to log in without username and password should return 'Username and Password are required'", async ({page}) => {

        await loginPage.login("", "");

        expect(await loginPage.getErrorMessage()).toContain("Username and Password are required")
});

test("@Sad Attempting to log in without username should return 'Epic sadface: Username is required'", async ({page}) => {

        await loginPage.login("", "a");

        expect(await loginPage.getErrorMessage()).toContain("Epic sadface: Username is required")
});

test("@Sad Attempting to log in without password should return 'Epic sadface: Password is required'", async ({page}) => {

        await loginPage.login("a", "");

        expect(await loginPage.getErrorMessage()).toContain("Epic sadface: Password is required")
});

test("@Sad Attempting to log in with incorrect username and password should return 'Epic sadface: Username and password do not match any user in this service'", async ({page}) => {

        await loginPage.login("a", "a");

        expect(await loginPage.getErrorMessage()).toContain("Epic sadface: Username and password do not match any user in this service")
});

// Need to Implement other users as well