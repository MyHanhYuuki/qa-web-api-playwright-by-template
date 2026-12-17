import { expect, type Locator, type Page } from '@playwright/test';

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

  /**
   * Signs out through the user menu and waits for the login form (target page, PW-03).
   * The menu is rendered only after the app has loaded the user's data, which can lag behind the account heading
   * when many sessions log in at once. Signing out is a step, not an oracle, so the method waits (bounded) for the
   * menu and re-opens it until the sign-out item shows; a menu that never shows still fails with a clear message.
   */
  async signOut() {
    await expect(this.userMenu, 'menu người dùng hiện sau khi tải xong dữ liệu người dùng').toBeVisible({ timeout: 15_000 });
    await expect(async () => {
      await this.userMenu.click();
      await expect(this.signOutItem).toBeVisible({ timeout: 2_000 });
    }, 'mở menu người dùng thấy mục Sign out').toPass({ timeout: 15_000 });
    await this.signOutItem.click();
    await this.loginSubmit.waitFor();
  }
}
