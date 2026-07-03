import { Page, Locator } from "@playwright/test";
import {BasePage} from "./BasePage"

export class NavigationComponent extends BasePage {

    private navigationBurgerOpenButton: Locator;
    private navigationBurgerCloseButton: Locator;
    private allItemsNavLink: Locator;
    private aboutNavLink: Locator;
    private logoutNavLink: Locator;
    private resetAppStateNavLink: Locator;
    private burgerMenuWrapper: Locator;

    public constructor(page: Page) {
        
        super(page);

        this.navigationBurgerOpenButton = page.locator("#react-burger-menu-btn");
        this.navigationBurgerCloseButton = page.locator("#react-burger-cross-btn");
        this.allItemsNavLink = page.locator("#inventory_sidebar_link");
        this.aboutNavLink = page.locator("#about_sidebar_link");
        this.logoutNavLink = page.locator("#logout_sidebar_link");
        this.resetAppStateNavLink = page.locator("#reset_sidebar_link");
        this.burgerMenuWrapper = page.locator(".bm-menu-wrap");

        

    }

    private async navigateViaBurger(locator: Locator) {

        const isNavigationMenuHidden = await this.burgerMenuWrapper.getAttribute("aria-hidden") == "true";

        if (isNavigationMenuHidden) {
            await this.navigationBurgerOpenButton.click();
        }
        await locator.click();
    }

    public async navigateToLogout() {await this.navigateViaBurger(this.logoutNavLink)}

}