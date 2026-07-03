import { Page } from "@playwright/test";

export class BasePage {

    
    readonly page: Page

    public constructor(page: Page) {

        this.page = page;

    }
}