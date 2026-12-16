import { test as base, expect, type BrowserContext, type BrowserContextOptions } from '@playwright/test';
import { Evidence } from '../utils/evidence';
import { guardContext, guardRequest } from '../utils/target-guard';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';

/*
 * Shared fixtures of the starter. Project-specific fixtures (Page Objects, "logged in" preconditions, test accounts)
 * are added at step 0 / step 3 (tooling-web-api-playwright.md section 6), next to the ones below.
 */
/** Bounded wait for the login button of a new session (a local page load takes ~1–3 s). */
const FORM_WAIT_MS = 10_000;

type Fixtures = {
  /** Annotated screenshots + video per test case (active only with EVIDENCE=1). */
  evidence: Evidence;
  /** A SECOND, independent browser session with the C-47 guard attached (e.g. two users at once). Closed after the test. */
  newContext: (options?: BrowserContextOptions) => Promise<BrowserContext>;
  /** Login screen Page Object on the test's own page (not opened yet). */
  loginPage: LoginPage;
  /** Account page / user menu Page Object on the test's own page. */
  accountPage: AccountPage;
  /**
   * Opens the login screen in a NEW guarded browser session (empty storage): one per variant / attempt. Waits at most
   * FORM_WAIT_MS for the login button (review N4): by default a missing button throws (clear red, not a hang to the
   * test timeout); `{ allowMissingForm: true }` returns the page anyway so the caller can record it and go on.
   */
  freshLogin: (options?: { allowMissingForm?: boolean }) => Promise<LoginPage>;
};

export const test = base.extend<Fixtures>({
  /**
   * C-47: every request of any method (navigation, page resources, XHR / fetch) and every WebSocket to a target outside
   * qa-targets.json is aborted before it leaves the machine; this applies to every page of the test's context.
   */
  context: async ({ context }, use) => {
    await use(await guardContext(context));
  },

  /** C-47 for the `request` fixture (API tests): absolute URLs outside the list are rejected before sending. */
  request: async ({ request }, use) => {
    await use(guardRequest(request));
  },

  newContext: async ({ browser }, use) => {
    const contexts: BrowserContext[] = [];
    await use(async (options) => {
      // eslint-disable-next-line no-restricted-properties -- the one place that creates contexts; the guard is attached here
      const context = await guardContext(await browser.newContext(options));
      contexts.push(context);
      return context;
    });
    for (const c of contexts) await c.close();
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },

  freshLogin: async ({ newContext }, use) => {
    await use(async ({ allowMissingForm = false } = {}) => {
      const loginPage = new LoginPage(await (await newContext()).newPage());
      try {
        await loginPage.goto({ timeout: FORM_WAIT_MS });
      } catch (e) {
        if (!allowMissingForm) throw e;
      }
      return loginPage;
    });
  },

  /**
   * CPU_THROTTLE=<n> (e.g. 4): slow the test's own page down n times (Chromium CDP), to reproduce races that only
   * show on a slow CI machine (a race once seen only on CI). Opt-in only: normal runs and CI are unchanged.
   * Pages opened later in the test (2nd tab, newContext) are not throttled.
   */
  page: async ({ page, browserName }, use) => {
    const rate = Number(process.env.CPU_THROTTLE ?? 0);
    if (rate > 1 && browserName === 'chromium') {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    }
    await use(page);
  },

  evidence: [
    async ({ page }, use, testInfo) => {
      const evidence = new Evidence(page, testInfo);
      await use(evidence);
      await evidence.finish(page);
    },
    { auto: true },
  ],
});

export { expect };
