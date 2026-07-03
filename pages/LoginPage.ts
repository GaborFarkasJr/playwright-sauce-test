import { Page, Locator } from "@playwright/test";
import {BasePage} from "./BasePage"

export class LoginPage extends BasePage {

    // Locators
    private usernameField: Locator;
    private passwordField: Locator;
    private loginButton: Locator;
    private errorMessageBox: Locator

    public constructor(page:Page) {
        super(page);
        this.usernameField = page.getByPlaceholder("Username");
        this.passwordField = page.getByPlaceholder("Password");
        this.loginButton = page.locator("#login-button")
        this.errorMessageBox = page.locator(".error-message-container")
    }

    public async login(username: string, password: string) {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }

    public async getErrorMessage(): Promise<string> {
        
        const errorMessage = await this.errorMessageBox.textContent();
        
        if (errorMessage == null) return "";
        else return errorMessage;
    }
}