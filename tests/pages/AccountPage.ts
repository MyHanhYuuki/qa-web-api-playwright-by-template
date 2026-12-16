import type { Locator, Page } from '@playwright/test';

/** Account page `/#/account` and the user menu of the top bar (locators read on the live site, step 3). */
export class AccountPage {
  readonly page: Page;
  /** `<h1 data-test="page-title">My account</h1>`: only the account page has this heading text. */
  readonly heading: Locator;
  /** User menu button; its accessible name shows the user's name (this build: "User Data not found"), so test id. */
  readonly userMenu: Locator;
  readonly signOutItem: Locator;
  private readonly loginSubmit: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'My account', level: 1, exact: true });
    this.userMenu = page.getByTestId('nav-user-menu');
    this.signOutItem = page.getByTestId('nav-sign-out');
    this.loginSubmit = page.getByTestId('login-submit');
  }

  /** Opens `/#/account` directly; the caller checks where the app lands (account page or login redirect). */
  async open() {
    await this.page.goto('/#/account');
  }

  /** Signs out through the user menu and waits for the login form (target page, PW-03). */
  async signOut() {
    await this.userMenu.click();
    await this.signOutItem.click();
    await this.loginSubmit.waitFor();
  }
}
