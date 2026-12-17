/**
 * Independent reproduction of BUG-01 → BUG-04 (bug-reporter, step 6), separate from the test suite.
 *   TOOLSHOP_CUSTOMER_PASSWORD=<password> npm run repro -- toolshop-login-screen [-g "BUG-01"]
 * Not the test code: CSS ids / classes instead of data-test ids, submit with the Enter key, a new browser session per
 * attempt. Each scenario runs twice (repro-kit); screenshots + README go to evidence/bugs/<ticket>_<BUG>/manual/.
 * BUG-01 uses customer2 only (lockout account, HITL #0 Q5); it never seeds: the @lockout group seeds before its own run.
 */
import { test, expect, type Page, type Response } from '@playwright/test';
import { reproKit, type Ctx, type Row } from './repro-kit';
import { users, passwordOf } from '../data/users';
import { apiBaseUrl } from '../utils/toolshop-api';
import { guardRequest } from '../utils/target-guard';

const FEATURE = 'toolshop-login-screen';
const { shot, reproduce } = reproKit(FEATURE, `tests/repro/${FEATURE}.repro.ts`);

/** Fixed wrong password (never the real one); results must be identical between the two runs. */
const WRONG = 'repro-wrong-pass';
const FAKE_TOKEN = 'fake-token-repro';

/** Locators read from the DOM of the login form (step 6 probe), deliberately not the data-test ids of the tests. */
const CSS = {
  email: 'input#email',
  password: 'input#password',
  submit: 'input.btnSubmit',
  alert: 'div.alert-danger',
  heading: 'h1[data-test="page-title"]',
  /** Any field-bound error a fixed build could show (Bootstrap / Angular / Toolshop naming). */
  fieldError: 'form .invalid-feedback, form .is-invalid, form [data-test="email-error"], form [data-test="password-error"]',
};

const isLoginPost = (r: Response) => r.request().method() === 'POST' && new URL(r.url()).pathname === '/users/login';

async function openLogin(page: Page) {
  await page.goto('/#/auth/login');
  await page.locator(CSS.submit).waitFor();
}

/** Submits with the Enter key in the password field; returns the login response (null when no request was sent). */
async function submitWithEnter(page: Page): Promise<Response | null> {
  const response = page.waitForResponse(isLoginPost, { timeout: 10_000 }).catch(() => null);
  await page.locator(CSS.password).press('Enter');
  const res = await response;
  await page.locator(`${CSS.alert}, ${CSS.heading}`).waitFor();
  return res;
}

/** Status + body of a failed login, or "token received" (the token value is never written). */
async function describeResponse(res: Response | null): Promise<string> {
  if (!res) return 'không có request POST /users/login';
  const body = await res.text().catch(() => '');
  let token = false;
  try {
    token = Boolean((JSON.parse(body) as { access_token?: string }).access_token);
  } catch {
    token = false;
  }
  return token ? `POST /users/login trả HTTP ${res.status()}, body có access_token (không ghi giá trị)` : `POST /users/login trả HTTP ${res.status()} ${body.slice(0, 80)}`;
}

async function alertText(page: Page): Promise<string> {
  return (await page.locator(CSS.alert).count()) ? (await page.locator(CSS.alert).innerText()).trim() : '(không có)';
}

/** One login attempt in a NEW session; returns the row text parts. */
async function attempt(c: Ctx, email: string, password: string) {
  await openLogin(c.page);
  await c.page.locator(CSS.email).fill(email);
  await c.page.locator(CSS.password).fill(password);
  const res = await submitWithEnter(c.page);
  return {
    response: await describeResponse(res),
    alert: await alertText(c.page),
    fieldErrors: await c.page.locator(CSS.fieldError).count(),
    // after a successful login the form is gone (account page): no class to read
    emailClass: (await c.page.locator(CSS.email).count()) ? ((await c.page.locator(CSS.email).getAttribute('class')) ?? '') : '',
    path: new URL(c.page.url()).hash,
  };
}

test('BUG-01 Không khoá customer2 sau 3 lần sai mật khẩu liên tiếp', async ({ browser }) => {
  test.setTimeout(180_000);
  const customer2 = users.customer2.email;
  await reproduce(
    browser,
    'BUG-01',
    'Sai mật khẩu customer2 4 lần liên tiếp qua giao diện (mỗi lần một phiên mới, gửi bằng phím Enter), rồi đăng nhập đúng; biến thể qua API: 6 lần sai rồi 1 lần đúng.',
    async (open) => {
      const rows: Row[] = [];
      for (const n of [1, 2, 3, 4]) {
        const c = await open(true);
        const a = await attempt(c, customer2, WRONG);
        rows.push({
          action: `Phiên mới, customer2 + mật khẩu sai, Enter (lần sai thứ ${n})`,
          result: `${a.response}; thông báo "${a.alert}"`,
          shot: n >= 3 ? await shot(c, `0${n - 2}-sai-lan-${n}.png`, CSS.alert) : undefined,
        });
      }
      const ok = await open(true);
      const right = await attempt(ok, customer2, passwordOf(users.customer2));
      const heading = (await ok.page.locator(CSS.heading).count()) ? (await ok.page.locator(CSS.heading).innerText()).trim() : '(không có)';
      rows.push({
        action: 'Phiên mới, customer2 + mật khẩu đúng, Enter (sau 4 lần sai)',
        result: `${right.response}; URL ${right.path}; tiêu đề "${heading}"`,
        shot: await shot(ok, '03-dang-nhap-dung-sau-4-lan-sai.png', CSS.heading),
      });

      const c = await open(true);
      const api = guardRequest(c.page.request);
      const url = `${apiBaseUrl()}/users/login`;
      const wrong: number[] = [];
      for (let i = 0; i < 6; i++) wrong.push((await api.post(url, { data: { email: customer2, password: WRONG } })).status());
      const good = await api.post(url, { data: { email: customer2, password: passwordOf(users.customer2) } });
      const goodToken = Boolean(((await good.json().catch(() => ({}))) as { access_token?: string }).access_token);
      rows.push({
        action: 'Biến thể API (không qua giao diện): 6 lần POST /users/login sai mật khẩu customer2, rồi 1 lần đúng',
        result: `6 lần sai: HTTP ${wrong.join(', ')}; lần đúng: HTTP ${good.status()}, ${goodToken ? 'có access_token' : 'không có access_token'}`,
      });
      expect(rows.length).toBe(6);
      return rows;
    },
    'lần sai thứ 3 và thứ 4 vẫn hiện "Invalid email or password" (không có thông báo khoá), đăng nhập đúng sau đó vào được trang tài khoản và nhận access_token; qua API, 6 lần sai rồi 1 lần đúng cũng nhận access_token. Hệ thống không khoá tài khoản.',
  );
});

test('BUG-02 Bấm Login khi trống không báo ô bắt buộc', async ({ browser }) => {
  test.setTimeout(120_000);
  const variants = [
    { id: 'a', name: 'cả hai ô trống', email: '', password: '' },
    { id: 'b', name: 'chỉ trống email (mật khẩu có giá trị)', email: '', password: WRONG },
    { id: 'c', name: 'chỉ trống mật khẩu (email hợp lệ)', email: 'qa-repro-required@example.com', password: '' },
  ];
  await reproduce(
    browser,
    'BUG-02',
    'Gửi form đăng nhập bằng phím Enter khi trống một hoặc cả hai ô, mỗi biến thể một phiên mới.',
    async (open) => {
      const rows: Row[] = [];
      for (const [i, v] of variants.entries()) {
        const c = await open(true);
        const a = await attempt(c, v.email, v.password);
        rows.push({
          action: `Biến thể ${v.id}: ${v.name}, Enter`,
          result: `${a.response}; thông báo "${a.alert}"; lỗi gắn ô: ${a.fieldErrors}; URL ${a.path}`,
          shot: await shot(c, `0${i + 1}-bien-the-${v.id}.png`, `${CSS.alert}, ${CSS.email}, ${CSS.password}`),
        });
      }
      return rows;
    },
    'cả ba biến thể chỉ hiện "Invalid email or password", không có lỗi gắn ô email hoặc ô mật khẩu và không có chữ "required" / "mandatory"; request đăng nhập vẫn được gửi và API trả 401.',
  );
});

test('BUG-03 Email sai định dạng không báo sai định dạng', async ({ browser }) => {
  test.setTimeout(150_000);
  const variants = [
    { id: 'a', name: 'thiếu @', email: 'abc' },
    { id: 'b', name: 'thiếu tên miền', email: 'user@' },
    { id: 'c', name: 'có khoảng trắng', email: 'us er@example.com' },
    { id: 'd', name: 'hai dấu @', email: 'user@@example.com' },
    { id: 'e', name: 'đối chứng: đúng định dạng, không có trong hệ thống', email: 'qa-repro-format@example.com' },
  ];
  await reproduce(
    browser,
    'BUG-03',
    'Nhập email sai định dạng (4 dạng) và một email đúng định dạng làm đối chứng, mật khẩu sai, gửi bằng phím Enter, mỗi biến thể một phiên mới.',
    async (open) => {
      const rows: Row[] = [];
      for (const [i, v] of variants.entries()) {
        const c = await open(true);
        const a = await attempt(c, v.email, WRONG);
        const valid = /\bng-valid\b/.test(a.emailClass) ? 'ng-valid' : /\bng-invalid\b/.test(a.emailClass) ? 'ng-invalid' : 'không rõ';
        rows.push({
          action: `Biến thể ${v.id}: email \`${v.email}\` (${v.name}), Enter`,
          result: `${a.response}; thông báo "${a.alert}"; ô email ${valid}; lỗi gắn ô: ${a.fieldErrors}`,
          shot: await shot(c, `0${i + 1}-bien-the-${v.id}.png`, `${CSS.alert}, ${CSS.email}`),
        });
      }
      return rows;
    },
    'bốn dạng email sai định dạng cho đúng phản hồi của email đúng định dạng (đối chứng): request vẫn gửi, API trả 401, chỉ hiện "Invalid email or password", ô email vẫn ng-valid, không có lỗi gắn ô.',
  );
});

test('BUG-04 Token giả mở trang tài khoản về trang chủ thay vì trang đăng nhập', async ({ browser }) => {
  test.setTimeout(120_000);
  const cases = [
    { id: 'đối chứng', name: 'không có token, mở /#/account', route: '/#/account', token: false },
    { id: 'a', name: 'token giả trong sessionStorage auth-token, mở /#/account', route: '/#/account', token: true },
    { id: 'b', name: 'token giả trong sessionStorage auth-token, mở /#/account/favorites', route: '/#/account/favorites', token: true },
  ];
  await reproduce(
    browser,
    'BUG-04',
    'Mở thẳng trang tài khoản khi chưa đăng nhập, có và không có token giả trong sessionStorage (khoá auth-token), mỗi tình huống một phiên mới.',
    async (open) => {
      const rows: Row[] = [];
      for (const [i, v] of cases.entries()) {
        const c = await open(true);
        const me: number[] = [];
        c.page.on('response', (r) => {
          if (new URL(r.url()).pathname === '/users/me') me.push(r.status());
        });
        if (v.token) {
          await openLogin(c.page);
          await c.page.evaluate((t) => sessionStorage.setItem('auth-token', t), FAKE_TOKEN);
          await c.page.goto('about:blank');
        }
        await c.page.goto(v.route);
        await c.page.waitForURL((u) => !u.hash.startsWith('#/account'), { timeout: 15_000 }).catch(() => undefined);
        await expect(c.page.locator('a[href="#/auth/login"]')).not.toHaveCount(0);
        const form = (await c.page.locator(CSS.submit).count()) > 0;
        const heading = (await c.page.locator(CSS.heading).count()) ? (await c.page.locator(CSS.heading).innerText()).trim() : '(không có)';
        const signIn = await c.page.getByRole('link', { name: 'Sign in' }).isVisible();
        rows.push({
          action: `${v.id === 'đối chứng' ? 'Đối chứng' : `Biến thể ${v.id}`}: ${v.name}`,
          result: `URL cuối ${new URL(c.page.url()).hash || '#/'}; form đăng nhập ${form ? 'có' : 'không có'}; tiêu đề trang tài khoản ${heading}; menu "Sign in" ${signIn ? 'hiện' : 'không hiện'}; GET /users/me: ${[...new Set(me)].join(', ') || 'không gọi'}`,
          shot: await shot(c, `0${i + 1}-${v.token ? `token-gia-${v.id}` : 'doi-chung-khong-token'}.png`, v.token ? 'a[href="#/auth/login"]' : CSS.submit),
        });
      }
      return rows;
    },
    'không có token thì ứng dụng chuyển về trang đăng nhập; có token giả thì ứng dụng về trang chủ #/ (menu "Sign in"), không hiện form đăng nhập. Nội dung tài khoản không hiện và API từ chối token giả.',
  );
});
