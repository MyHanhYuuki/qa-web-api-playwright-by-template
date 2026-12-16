import type { Locator, Page, Request, Response } from '@playwright/test';

/** One `POST /users/login` exchange caught from the page (not a separate request). */
export type LoginExchange = { status: number; body: string; accessToken?: string };

/** Result of one submit: every `POST /users/login` the page sent during the action (0, 1 or 2 with a double click). */
export type LoginAttempt = { exchanges: LoginExchange[] };

export type SubmitHow = 'click' | 'enter' | 'dblclick';

const isLoginPost = (r: Request) => r.method() === 'POST' && new URL(r.url()).pathname === '/users/login';

/** Key of the token the UI stores after login (read on the live site, step 3: sessionStorage, not localStorage). */
export const TOKEN_KEY = 'auth-token';

/**
 * Login screen `/#/auth/login` (locators read on the live site, step 3).
 * Form fields use the `data-test` ids that the test cases name (`email`, `password`, `login-submit`, `login-error`).
 */
export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  /** Eye button next to the password field: the only button of the password component, icon only (no accessible name). */
  readonly eyeButton: Locator;
  /** General error under the form (observed: "Invalid email or password"). */
  readonly generalError: Locator;
  /**
   * Field-bound errors. ASSUMPTION, not observed: `email-error` / `password-error` follow the `<field>-error` naming of
   * the observed `login-error` (Toolshop `data-test` convention); this build shows no field error (BUG-02, BUG-03), so
   * the ids could not be read on the live site (test-data.md "Chờ bước 3"). A fixed build may use other ids:
   * `shownMessages().anyError` reads every `[data-test$="-error"]` for the failure message (diagnosis only, not oracle).
   */
  readonly emailError: Locator;
  readonly passwordError: Locator;
  /** Diagnosis only (review N2): every element whose `data-test` ends with `-error`. */
  readonly anyError: Locator;
  /** Heading of the account page: the sign that a login succeeded. */
  readonly accountHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.submitButton = page.getByTestId('login-submit');
    this.eyeButton = page.locator('app-password-input').getByRole('button');
    this.generalError = page.getByTestId('login-error');
    this.emailError = page.getByTestId('email-error');
    this.passwordError = page.getByTestId('password-error');
    this.anyError = page.locator('[data-test$="-error"]');
    this.accountHeading = page.getByRole('heading', { name: 'My account', level: 1, exact: true });
  }

  /** Opens the login screen and waits for its own submit button (PW-03), at most `timeout` ms (default: no own limit). */
  async goto({ timeout }: { timeout?: number } = {}) {
    await this.page.goto('/#/auth/login');
    await this.submitButton.waitFor({ timeout });
  }

  async fill(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  /**
   * Submits and waits until THIS attempt is done. Every `POST /users/login` sent during the action is caught with its
   * response (status, raw body, access_token).
   * `expectRequest` (default): the wait for the response is started BEFORE the click, so it can only match this
   * attempt's request; then the response body of every request of the action is fully received (`finished()`), and
   * only then the outcome on screen is awaited. A message of an earlier attempt in the same session may still be on
   * screen while the UI renders the new one (review L2): callers check texts with retrying assertions
   * (`expect(...).toHaveText`), never with a one-shot read right after a repeated submit.
   * false: the client may block the request (empty / malformed input), then only the outcome on screen is awaited.
   */
  async submit(how: SubmitHow = 'click', { expectRequest = true } = {}): Promise<LoginAttempt> {
    const sent: Request[] = [];
    const onRequest = (r: Request) => {
      if (isLoginPost(r)) sent.push(r);
    };
    this.page.on('request', onRequest);
    try {
      const first = expectRequest ? this.page.waitForResponse((r) => isLoginPost(r.request())) : undefined;
      if (how === 'enter') await this.passwordInput.press('Enter');
      else if (how === 'dblclick') await this.submitButton.dblclick();
      else await this.submitButton.click();
      if (first) await (await first).finished();
      const responses: (Response | null)[] = [];
      for (const req of sent) {
        const res = await req.response();
        if (res) await res.finished();
        responses.push(res);
      }
      const outcome = this.accountHeading.or(this.generalError).or(this.emailError).or(this.passwordError);
      // eslint-disable-next-line playwright/no-nth-methods -- any one of the alternative outcome markers is enough; order is irrelevant
      await outcome.first().waitFor();
      const exchanges: LoginExchange[] = [];
      for (const res of responses) {
        const body = res ? await res.text().catch(() => '') : '';
        let accessToken: string | undefined;
        try {
          accessToken = (JSON.parse(body) as { access_token?: string }).access_token;
        } catch {
          accessToken = undefined;
        }
        exchanges.push({ status: res?.status() ?? 0, body, accessToken });
      }
      return { exchanges };
    } finally {
      this.page.off('request', onRequest);
    }
  }

  /** fill + submit */
  async login(email: string, password: string, how: SubmitHow = 'click', opts?: { expectRequest?: boolean }) {
    await this.fill(email, password);
    return this.submit(how, opts);
  }

  /**
   * Texts of the messages shown now (no wait; call after the FIRST submit of a page, see submit()). `anyError`: every
   * `[data-test$="-error"]` text, for failure messages only (review N2); oracles read general / email / password.
   */
  async shownMessages(): Promise<{ general: string[]; email: string[]; password: string[]; anyError: string[] }> {
    const read = async (l: Locator) => (await l.allTextContents()).map((t) => t.trim()).filter(Boolean);
    return {
      general: await read(this.generalError),
      email: await read(this.emailError),
      password: await read(this.passwordError),
      anyError: await read(this.anyError),
    };
  }

  async clickEye() {
    await this.eyeButton.click();
  }

  /** Token the UI keeps for the session (null when none). */
  async storedToken(): Promise<string | null> {
    return this.page.evaluate((key) => sessionStorage.getItem(key) ?? localStorage.getItem(key), TOKEN_KEY);
  }

  /** TD-07: writes a fake token into the token key `auth-token` (sessionStorage, where the UI reads it; also localStorage). */
  async writeToken(token: string) {
    await this.page.evaluate(
      ([key, value]) => {
        localStorage.setItem(key, value);
        sessionStorage.setItem(key, value);
      },
      [TOKEN_KEY, token] as const,
    );
  }
}
