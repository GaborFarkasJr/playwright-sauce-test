import { expect } from "@playwright/test";
import { test } from "../PageFixtures";
import { NavigationComponent } from "../pages/NavigationComponent";
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

// Global variables
let navigator: NavigationComponent;

test.beforeEach(async ({page, setupPage, loggedInAsStandardUser}) => {
        navigator = new NavigationComponent(page);
})

test("Given I am logged in, logging out should take me to login page", async ({page}) => {

    await navigator.navigateToLogout();

    expect(page).toHaveURL("/");

})