import { test, expect } from '../fixtures';
import { users, passwordOf, loginData } from '../data/users';
import { messages, messageCriteria, isLatinScript } from '../data/messages';
import { CORRECT, gateThenFail } from '../utils/known-bug';
import { getMe } from '../utils/toolshop-api';
import { lockoutBlockReason, seedLockoutData } from '../utils/seed';
import { LoginPage, type LoginAttempt } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
import { accountRoutes } from '../data/routes';

/*
 * Feature toolshop-login-screen (qa-runs/toolshop-login-screen/test-cases.csv).
 * Runs: normal group  `--grep-invert @lockout`; then the @lockout group alone `--grep @lockout --workers=1`
 * (customer2 only, seed by the run itself: Q21, Q22).
 */

const LOGIN_URL = /\/#\/auth\/login$/;
const ACCOUNT_URL = /\/#\/account$/;
const is2xx = (status: number) => status >= 200 && status < 300;
const anyToken = (a: LoginAttempt) => a.exchanges.some((e) => e.accessToken !== undefined || /access_token/.test(e.body));
const observe = (description: string) => test.info().annotations.push({ type: 'quan sát', description });

/** What one wrong / right attempt returned: one request expected (single click / Enter). */
type Outcome = { status: number; body: string; message: string; url: string; token?: string };

async function outcomeOf(lp: LoginPage, attempt: LoginAttempt): Promise<Outcome> {
  // Precondition (hard): a single click sends exactly one login request; anything else is not the scenario of the TC
  expect(attempt.exchanges, 'mỗi lần bấm Login gửi đúng 1 POST /users/login').toHaveLength(1);
  const shown = await lp.shownMessages();
  const [ex] = attempt.exchanges;
  return {
    status: ex.status,
    body: ex.body,
    message: [...shown.general, ...shown.email, ...shown.password].join(' | '),
    url: lp.page.url(),
    token: ex.accessToken,
  };
}

/**
 * After Back from the account page: true when the login form shows, false when the app stays on / returns to the
 * account page (observation only, Q16). Waits for whichever of the two page markers shows first (review N5: no fixed
 * extra wait). The heading of the old page can stay on screen for a moment after the URL changes (PW-03, seen on TC-003):
 * when the URL is the login page, the form gets a short bounded wait before it counts as not shown.
 */
async function loginFormAfterBack(lp: LoginPage): Promise<boolean> {
  await expect(lp.page).toHaveURL(/\/#\/(auth\/login|account)$/);
  // eslint-disable-next-line playwright/no-nth-methods -- either marker ends the wait; which one is read just below
  await lp.submitButton.or(lp.accountHeading).first().waitFor();
  if (!LOGIN_URL.test(lp.page.url())) return lp.submitButton.isVisible();
  return lp.submitButton.waitFor({ timeout: 5_000 }).then(
    () => true,
    () => false,
  );
}

/** Correct login in a new session; used to reset the wrong-attempt counter (Q11). */
async function correctLogin(freshLogin: () => Promise<LoginPage>, user: typeof users.customer | typeof users.customer2) {
  const lp = await freshLogin();
  const attempt = await lp.login(user.email, passwordOf(user));
  const out = await outcomeOf(lp, attempt);
  await lp.page.context().close();
  return out;
}

test.describe('Đăng nhập Toolshop: nhóm thường', () => {
  test.describe('AC-1: đăng nhập, phiên, kiểm soát truy cập', () => {
    test.skip(!process.env.TOOLSHOP_CUSTOMER_PASSWORD, 'Thiếu TOOLSHOP_CUSTOMER_PASSWORD (đặt trên dòng lệnh hoặc .env cục bộ)');

    test('TC-001 Happy path: customer đăng nhập bằng email và mật khẩu hợp lệ', { tag: ['@AC-1', '@smoke'] }, async ({ page, loginPage, request, evidence }) => {
      await loginPage.goto();
      // Control before the action: no account page, no error, no token yet
      await expect(loginPage.accountHeading).toBeHidden();
      expect(await loginPage.storedToken()).toBeNull();
      await loginPage.fill(users.customer.email, passwordOf(users.customer));
      await evidence.shot('Nhập TD-01', { highlight: loginPage.submitButton, note: 'Đã nhập email và mật khẩu của customer, sắp bấm Login' });
      const attempt = await loginPage.submit();

      expect(attempt.exchanges, 'đúng 1 POST /users/login').toHaveLength(1);
      const [login] = attempt.exchanges;
      expect(is2xx(login.status), `POST /users/login trả mã 2xx (thực tế ${login.status})`).toBe(true);
      expect(login.accessToken, 'response có access_token').toMatch(/^\S+$/);
      await expect(page).toHaveURL(ACCOUNT_URL);
      await expect(loginPage.accountHeading).toBeVisible();
      await expect(loginPage.submitButton).toBeHidden();
      await expect(loginPage.generalError).toHaveCount(0);
      await evidence.shot('Trang tài khoản', { highlight: loginPage.accountHeading, note: 'URL /#/account, tiêu đề "My account", không có thông báo lỗi' });

      // Step 4: independent source (PW-33): the issued token belongs to customer
      const me = await getMe(request, login.accessToken ?? '');
      expect(me.status, 'GET /users/me trả 200').toBe(200);
      expect(me.email, 'GET /users/me trả email của TD-01').toBe(users.customer.email);
    });

    test('TC-002 Thao tác gửi: đăng nhập bằng phím Enter, rồi Back và gửi lại form', { tag: ['@AC-1'] }, async ({ page, loginPage, request, evidence }) => {
      await loginPage.goto();
      await loginPage.fill(users.customer.email, passwordOf(users.customer));
      const attempt = await loginPage.submit('enter');
      expect(attempt.exchanges, 'Enter gửi 1 POST /users/login').toHaveLength(1);
      await expect(page).toHaveURL(ACCOUNT_URL);
      await expect(loginPage.accountHeading).toBeVisible();
      await expect(loginPage.generalError).toHaveCount(0);
      await evidence.shot('Sau Enter', { highlight: loginPage.accountHeading, note: 'Đăng nhập bằng Enter: trang tài khoản hiện' });

      await page.goBack();
      // Either the login form shows again or the app moves on to the account page: observation only (Q16)
      const formShown = await loginFormAfterBack(loginPage);
      observe(`TC-002 bước 3: sau Back ${formShown ? 'form đăng nhập hiện' : 'trang tự chuyển'} (${page.url()})`);
      await evidence.shot('Sau Back', { note: 'Quan sát: form đăng nhập hiện hay trang tự chuyển (không là điều kiện đạt)' });
      // Form shown then gone (the app moved on by itself): nothing to submit again
      if (formShown && (await loginPage.submitButton.isVisible())) {
        await loginPage.fill(users.customer.email, passwordOf(users.customer));
        await loginPage.submit();
      }
      await expect(page).toHaveURL(ACCOUNT_URL);
      await expect(loginPage.accountHeading).toBeVisible();
      await expect(loginPage.generalError).toHaveCount(0);
      await evidence.shot('Sau khi gửi lại', { highlight: loginPage.accountHeading, note: 'Vẫn ở trang tài khoản, không có lỗi' });

      const token = await loginPage.storedToken();
      const me = await getMe(request, token ?? '');
      expect(me.status, 'GET /users/me bằng token đang dùng trả 200').toBe(200);
      expect(me.email, 'vẫn là tài khoản của TD-01').toBe(users.customer.email);
    });

    test('TC-003 Giữ phiên: tải lại trang và Back về trang đăng nhập không làm mất phiên', { tag: ['@AC-1'] }, async ({ page, loginPage, accountPage, evidence }) => {
      await loginPage.goto();
      await loginPage.login(users.customer.email, passwordOf(users.customer));
      await expect(loginPage.accountHeading).toBeVisible();

      await page.reload();
      await expect(page).toHaveURL(ACCOUNT_URL);
      await expect(accountPage.heading).toBeVisible();
      await expect(loginPage.submitButton).toBeHidden();
      await evidence.shot('Sau F5', { highlight: accountPage.heading, note: 'Tải lại: vẫn ở trang tài khoản' });

      await page.goBack();
      observe(`TC-003 bước 3: sau Back ${(await loginFormAfterBack(loginPage)) ? 'form đăng nhập hiện' : 'trang tự chuyển'} (${page.url()})`);
      await evidence.shot('Sau Back', { note: 'Quan sát: form hiện hay tự chuyển trang (không là điều kiện đạt)' });

      await accountPage.open();
      await expect(page).toHaveURL(ACCOUNT_URL);
      await expect(accountPage.heading).toBeVisible();
      await expect(loginPage.submitButton).toBeHidden();
      await evidence.shot('Mở thẳng /#/account', { highlight: accountPage.heading, note: 'Không phải đăng nhập lại' });
    });

    test('TC-004 Đăng xuất rồi Back hoặc mở /#/account thì về trang đăng nhập; đăng nhập lại được', { tag: ['@AC-1'] }, async ({ page, loginPage, accountPage, request, evidence }) => {
      await loginPage.goto();
      await loginPage.login(users.customer.email, passwordOf(users.customer));
      await expect(accountPage.heading).toBeVisible();

      await accountPage.signOut();
      await evidence.shot('Sau đăng xuất', { highlight: loginPage.submitButton, note: 'Đã đăng xuất qua menu người dùng' });

      await page.goBack();
      await expect(page).toHaveURL(LOGIN_URL);
      await expect(loginPage.submitButton).toBeVisible();
      await expect(loginPage.emailInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(accountPage.heading).toBeHidden();
      await evidence.shot('Sau Back', { highlight: loginPage.submitButton, note: 'Không hiện trang tài khoản; form đăng nhập hiện' });

      await accountPage.open();
      await expect(page).toHaveURL(LOGIN_URL);
      await expect(loginPage.submitButton).toBeVisible();
      await expect(accountPage.heading).toBeHidden();
      await evidence.shot('Mở thẳng /#/account', { highlight: loginPage.submitButton, note: 'Chuyển về trang đăng nhập' });

      const again = await loginPage.login(users.customer.email, passwordOf(users.customer));
      await expect(page).toHaveURL(ACCOUNT_URL);
      await expect(accountPage.heading).toBeVisible();
      await evidence.shot('Đăng nhập lại', { highlight: accountPage.heading, note: 'Đăng nhập lại vào trang tài khoản' });

      expect(again.exchanges, 'đăng nhập lại gửi 1 POST /users/login').toHaveLength(1);
      const me = await getMe(request, again.exchanges[0].accessToken ?? '');
      expect(me.status, 'GET /users/me bằng token mới trả 200').toBe(200);
      expect(me.email).toBe(users.customer.email);
    });

    test('TC-005 Kiểm soát truy cập: chưa đăng nhập mở trang tài khoản và trang con thì về trang đăng nhập', { tag: ['@AC-1', '@security'] }, async ({ newContext, evidence }) => {
      test.setTimeout(90_000); // 6 sessions × ~3 s + up to 6 × 4 soft checks × 2 s, +30 %
      // Step 1 then step 2 (TD-08): each path in its own new, logged-out session (empty storage), full page load
      for (const path of [accountRoutes.home, ...accountRoutes.subPages]) {
        await test.step(`Mở thẳng ${path}`, async () => {
          const page = await (await newContext()).newPage();
          const lp = new LoginPage(page);
          const ap = new AccountPage(page);
          await page.goto(path);
          await expect.soft(page, `${path}: URL chuyển về /#/auth/login`).toHaveURL(LOGIN_URL);
          await expect.soft(lp.submitButton, `${path}: form đăng nhập hiện (login-submit)`).toBeVisible();
          await expect.soft(lp.emailInput, `${path}: form đăng nhập hiện (email)`).toBeVisible();
          await expect.soft(lp.passwordInput, `${path}: form đăng nhập hiện (password)`).toBeVisible();
          // No account content: account heading, any page title of the account area, invoice detail, user menu
          await expect.soft(ap.heading, `${path}: không hiện tiêu đề My account`).toBeHidden();
          await expect.soft(page.getByTestId('page-title'), `${path}: không hiện tiêu đề trang (page-title)`).toBeHidden();
          await expect.soft(page.getByText(accountRoutes.invoiceDetailHeading, { exact: true }), `${path}: không hiện chi tiết hoá đơn`).toBeHidden();
          await expect.soft(ap.userMenu, `${path}: không hiện menu người dùng`).toBeHidden();
          await evidence.shot(`Mở thẳng ${path}`, { page, highlight: lp.submitButton, note: 'Phải ở trang đăng nhập, không hiện nội dung tài khoản' });
          await page.context().close();
        });
      }
    });

    test('TC-006 Kiểm soát truy cập: token giả trong sessionStorage (khoá auth-token) không vào được trang tài khoản', { tag: ['@AC-1', '@security', '@BUG-04'] }, async ({ page, request, loginPage, accountPage, evidence }) => {
      await loginPage.goto();
      // The UI keeps its token in sessionStorage 'auth-token' (read on the live site); TD-07 goes there (also localStorage)
      await loginPage.writeToken(loginData.fakeToken);
      expect(await loginPage.storedToken(), 'token giả đã ghi').toBe(loginData.fakeToken);

      // Review L1: restart the app so no login state can come from memory. Unload the document, then step 3 is a full
      // page load of /#/account that boots the app with TD-07 in storage (sessionStorage stays with the tab). The start
      // of step 3 is a blank page, so the URL and form checked below are not true before the step.
      await page.goto('about:blank');
      expect(await page.evaluate(() => location.href), 'ứng dụng đã được dỡ khỏi tab trước bước 3').toBe('about:blank');
      await accountPage.open();
      // Hard: the app must leave /#/account. Staying there with a fake token is a security failure, a real red (not BUG-04).
      await expect(page, 'bước 3: không ở lại /#/account với token giả').not.toHaveURL(/\/#\/account/);
      // Security part, correct today (Q23): no account content, the API refuses the fake token.
      await expect.soft(accountPage.heading, `bước 3: không hiện tiêu đề trang tài khoản ${CORRECT}`).toBeHidden();
      expect.soft((await getMe(request, loginData.fakeToken)).status, `GET /users/me với token giả trả 401 ${CORRECT}`).toBe(401);
      // Redirect target (Q23, BUG-04 Low): this build lands on the home page /#/, not on the login page.
      await expect.soft(page, 'bước 3: URL chuyển về /#/auth/login').toHaveURL(LOGIN_URL);
      await expect.soft(loginPage.submitButton, 'bước 3: form đăng nhập hiện').toBeVisible();
      await evidence.shot('Mở /#/account với token giả', { highlight: loginPage.submitButton, note: 'Phải ở trang đăng nhập, không hiện trang tài khoản' });
      gateThenFail('BUG-04: token giả mở /#/account thì về trang chủ /#/, không về trang đăng nhập như khi không có token');
    });

    test('TC-007 Ô mật khẩu che ký tự, nút mắt hiện / ẩn mật khẩu', { tag: ['@AC-1'] }, async ({ loginPage, evidence }) => {
      const pwd = loginData.wrongPassword();
      await loginPage.goto();
      await loginPage.passwordInput.fill(pwd);
      await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
      await evidence.shot('Nhập mật khẩu', { highlight: loginPage.passwordInput, note: 'Ô mật khẩu che ký tự (type=password)' });

      await loginPage.clickEye();
      await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
      await expect(loginPage.passwordInput).toHaveValue(pwd);
      await evidence.shot('Bấm nút mắt', { highlight: [loginPage.passwordInput, loginPage.eyeButton], note: 'Mật khẩu hiện (type=text), giá trị không đổi' });

      await loginPage.clickEye();
      await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
      await expect(loginPage.passwordInput).toHaveValue(pwd);
      await evidence.shot('Bấm nút mắt lần 2', { highlight: loginPage.passwordInput, note: 'Che lại (type=password), giá trị không đổi' });
    });

    test.describe('Riêng một test, retries 0 (chạy lại không cộng dồn lần sai của customer)', () => {
      test.describe.configure({ retries: 0 });

      test('TC-008 Đoán lỗi dữ liệu: email hoa / thường, khoảng trắng đầu cuối ở email và mật khẩu', { tag: ['@AC-1', '@AC-4'] }, async ({ freshLogin, request, evidence }) => {
        test.setTimeout(90_000); // 6 sessions × ~3 s + soft checks, +30 %
        const pwd = passwordOf(users.customer);
        const variants = [
          { id: 'a', name: 'email viết hoa', email: users.customer.email.toUpperCase(), password: pwd, bothBranches: true },
          { id: 'b', name: 'email có 2 khoảng trắng đầu cuối', email: `  ${users.customer.email}  `, password: pwd, bothBranches: true },
          { id: 'c', name: 'mật khẩu có 1 khoảng trắng đầu cuối', email: users.customer.email, password: ` ${pwd} `, bothBranches: false },
        ];
        for (const v of variants) {
          try {
            await test.step(`Biến thể ${v.id}: ${v.name}`, async () => {
              const lp = await freshLogin();
              const attempt = await lp.login(v.email, v.password);
              const loggedIn = await lp.accountHeading.isVisible();
              await evidence.shot(`Biến thể ${v.id}`, { page: lp.page, note: `${v.name}: xem trang đích / thông báo` });
              if (v.bothBranches && loggedIn) {
                observe(`TC-008 biến thể ${v.id}: nhánh vào tài khoản`);
                expect.soft(lp.page.url(), `biến thể ${v.id}: URL /#/account`).toMatch(ACCOUNT_URL);
                const me = await getMe(request, attempt.exchanges[0]?.accessToken ?? '');
                expect.soft(me.email, `biến thể ${v.id}: vào đúng tài khoản customer`).toBe(users.customer.email);
              } else {
                if (v.bothBranches) observe(`TC-008 biến thể ${v.id}: nhánh MSG-01`);
                expect.soft((await lp.shownMessages()).general, `biến thể ${v.id}: nguyên văn MSG-01`).toEqual([messages.invalidCredentials]);
                expect.soft(lp.page.url(), `biến thể ${v.id}: URL vẫn /#/auth/login`).toMatch(LOGIN_URL);
                expect.soft(anyToken(attempt), `biến thể ${v.id}: không có access_token`).toBe(false);
              }
              await lp.page.context().close();
            });
          } finally {
            // Q11: reset customer's wrong-attempt counter after every variant, whatever the result (review L4)
            await test.step(`Đặt lại bộ đếm sau biến thể ${v.id}`, async () => {
              const reset = await correctLogin(freshLogin, users.customer);
              expect(reset.url, 'đăng nhập đúng TD-01 để đặt lại bộ đếm').toMatch(ACCOUNT_URL);
            });
          }
        }
      });
    });
  });

  test.describe('AC-2: bỏ trống (BUG-02)', () => {
    /** Q20: per empty field, a field error with required/mandatory, or a general message naming the field plus it. */
    const requiredShown = (field: 'email' | 'password', shown: Awaited<ReturnType<LoginPage['shownMessages']>>) =>
      shown[field].some((t) => messageCriteria.required.test(t)) ||
      shown.general.some((t) => t.toLowerCase().includes(field) && messageCriteria.required.test(t));

    const cases = [
      { tc: 'TC-009', title: 'Bấm Login khi cả email và mật khẩu trống', tag: '@BUG-02', email: () => '', password: () => '', empty: ['email', 'password'] as const },
      { tc: 'TC-010', title: 'Bấm Login khi chỉ trống email, mật khẩu có giá trị', tag: '@BUG-02', email: () => '', password: loginData.wrongPassword, empty: ['email'] as const },
      { tc: 'TC-011', title: 'Bấm Login khi chỉ trống mật khẩu, email hợp lệ', tag: '@BUG-02', email: loginData.requiredEmail, password: () => '', empty: ['password'] as const },
    ];
    for (const c of cases) {
      test(`${c.tc} ${c.title}`, { tag: ['@AC-2', c.tag] }, async ({ page, loginPage, evidence }) => {
        await loginPage.goto();
        await expect(loginPage.generalError).toHaveCount(0);
        await loginPage.fill(c.email(), c.password());
        const attempt = await loginPage.submit('click', { expectRequest: false });
        const shown = await loginPage.shownMessages();
        await evidence.shot('Sau khi bấm Login', { highlight: [loginPage.generalError, loginPage.emailError, loginPage.passwordError], note: `Ô trống: ${c.empty.join(', ')}; xem thông báo bắt buộc` });

        await expect.soft(page, `URL vẫn /#/auth/login ${CORRECT}`).toHaveURL(LOGIN_URL);
        expect.soft(anyToken(attempt), `không có access_token ${CORRECT}`).toBe(false);
        expect.soft(await loginPage.storedToken(), `không lưu token ${CORRECT}`).toBeNull();

        for (const field of c.empty) {
          expect.soft(requiredShown(field, shown), `ô ${field} trống phải báo bắt buộc (MSG-02); thấy: ${JSON.stringify(shown)}`).toBe(true);
        }
        expect.soft(shown.general, 'MSG-01 không đạt AC-2 (Q12)').not.toContain(messages.invalidCredentials);
        gateThenFail('BUG-02: bấm Login khi trống chỉ báo "Invalid email or password", không báo ô bắt buộc');
      });
    }
  });

  test.describe('AC-3: email sai định dạng (BUG-03)', () => {
    /** Q20: general message with format / valid email, or an e-mail field error saying invalid / valid / format. */
    const formatShown = (shown: Awaited<ReturnType<LoginPage['shownMessages']>>) =>
      shown.general.some((t) => messageCriteria.formatGeneral.test(t)) || shown.email.some((t) => messageCriteria.formatField.test(t));

    test('TC-012 Email sai định dạng thiếu @', { tag: ['@AC-3', '@BUG-03'] }, async ({ page, loginPage, evidence }) => {
      await loginPage.goto();
      await expect(loginPage.generalError).toHaveCount(0);
      await loginPage.fill(loginData.noAt(), loginData.wrongPassword());
      const attempt = await loginPage.submit('click', { expectRequest: false });
      const shown = await loginPage.shownMessages();
      await evidence.shot('Sau khi bấm Login', { highlight: [loginPage.generalError, loginPage.emailError], note: 'Email thiếu @: xem thông báo sai định dạng' });

      await expect.soft(page, `URL vẫn /#/auth/login ${CORRECT}`).toHaveURL(LOGIN_URL);
      expect.soft(anyToken(attempt), `không có access_token ${CORRECT}`).toBe(false);
      expect.soft(formatShown(shown), `phải báo email sai định dạng (MSG-03); thấy: ${JSON.stringify(shown)}`).toBe(true);
      expect.soft(shown.general, 'MSG-01 không đạt AC-3 (Q12)').not.toContain(messages.invalidCredentials);
      gateThenFail('BUG-03: email sai định dạng chỉ báo "Invalid email or password"');
    });

    test('TC-013 Biến thể email sai định dạng: thiếu tên miền, có khoảng trắng, hai dấu @', { tag: ['@AC-3', '@BUG-03'] }, async ({ freshLogin, evidence }) => {
      test.setTimeout(60_000); // 3 sessions × ~3 s + soft checks, +30 %
      for (const email of loginData.malformed()) {
        await test.step(`Biến thể ${email}`, async () => {
          // Review N4: bounded wait; a variant without the button is recorded and the next variant still runs
          const lp = await freshLogin({ allowMissingForm: true });
          await expect.soft(lp.submitButton, `thấy nút login-submit ${CORRECT}`).toBeVisible();
          if (await lp.submitButton.isVisible()) {
            const attempt = await lp.login(email, loginData.wrongPassword(), 'click', { expectRequest: false });
            const shown = await lp.shownMessages();
            await evidence.shot(`Biến thể ${email}`, { page: lp.page, highlight: [lp.generalError, lp.emailError], note: 'Xem thông báo sai định dạng' });
            expect.soft(lp.page.url(), `${email}: URL vẫn /#/auth/login ${CORRECT}`).toMatch(LOGIN_URL);
            expect.soft(anyToken(attempt), `${email}: không có access_token ${CORRECT}`).toBe(false);
            expect.soft(formatShown(shown), `${email}: phải báo email sai định dạng (MSG-03); thấy: ${JSON.stringify(shown)}`).toBe(true);
            expect.soft(shown.general, `${email}: MSG-01 không đạt AC-3 (Q12)`).not.toContain(messages.invalidCredentials);
          }
          await lp.page.context().close();
        });
      }
      gateThenFail('BUG-03: email sai định dạng (3 biến thể) chỉ báo "Invalid email or password"');
    });
  });

  test.describe('AC-4, AC-7: sai thông tin, thông báo tiếng Anh', () => {
    test('TC-014 Email đúng định dạng không có trong hệ thống, mật khẩu ngẫu nhiên', { tag: ['@AC-4', '@smoke'] }, async ({ page, loginPage, evidence }) => {
      await loginPage.goto();
      await expect(loginPage.generalError).toHaveCount(0);
      await loginPage.fill(loginData.unknownAc4(), loginData.wrongPassword());
      const attempt = await loginPage.submit();
      await expect(loginPage.generalError).toHaveText(messages.invalidCredentials);
      await evidence.shot('Sau khi bấm Login', { highlight: loginPage.generalError, note: 'Nguyên văn "Invalid email or password"' });
      await expect(page).toHaveURL(LOGIN_URL);
      expect(attempt.exchanges, 'đúng 1 POST /users/login').toHaveLength(1);
      expect(anyToken(attempt), 'response không có access_token').toBe(false);
    });

    test('TC-015 Thông báo lỗi của màn hình đăng nhập bằng tiếng Anh', { tag: ['@AC-7'] }, async ({ freshLogin, evidence }) => {
      test.setTimeout(60_000);
      const cases = [
        { id: '1', name: 'hai ô trống', email: '', password: '' },
        { id: '2', name: 'TD-13 + TD-03', email: loginData.noAtI18n(), password: loginData.wrongPassword() },
        { id: '3', name: 'TD-12 + TD-03', email: loginData.unknownAc7(), password: loginData.wrongPassword() },
      ];
      const seen: string[] = [];
      for (const c of cases) {
        await test.step(`Bước ${c.id}: ${c.name}`, async () => {
          const lp = await freshLogin();
          await lp.login(c.email, c.password, 'click', { expectRequest: false });
          const shown = await lp.shownMessages();
          const all = [...shown.general, ...shown.email, ...shown.password];
          seen.push(...all);
          await evidence.shot(`Bước ${c.id}`, { page: lp.page, highlight: [lp.generalError, lp.emailError, lp.passwordError], note: 'Mọi thông báo lỗi phải là câu tiếng Anh' });
          expect.soft(all.length, `bước ${c.id}: có thông báo lỗi để kiểm`).toBeGreaterThan(0);
          for (const text of all) expect.soft(isLatinScript(text), `bước ${c.id}: "${text}" chỉ chữ Latin a–z, A–Z (RN-02)`).toBe(true);
          if (c.id === '3') expect.soft(shown.general, 'bước 3: nguyên văn MSG-01').toEqual([messages.invalidCredentials]);
          await lp.page.context().close();
        });
      }
      // M2: sentences not yet in MSG-xx are read by a person (semi-auto)
      const unknown = [...new Set(seen)].filter((t) => t !== messages.invalidCredentials);
      test.info().annotations.push({ type: 'M2', description: unknown.length ? `Cần người đọc xác nhận câu tiếng Anh: ${unknown.join(' | ')}` : 'Chỉ có MSG-01, không cần đọc thêm' });
    });
  });
});

/*
 * @lockout group (TC-016 → TC-019): customer2 only; separate run, 1 worker, retries 0, not serial (a failure does not
 * skip the next test). Seed order: seed (TC-016), TC-016, TC-017, TC-018, seed (TC-019), TC-019 (Q21, Q22).
 */
test.describe('Đăng nhập Toolshop: nhóm @lockout (customer2)', () => {
  test.describe.configure({ mode: 'default', retries: 0 });
  test.skip(!process.env.TOOLSHOP_CUSTOMER_PASSWORD, 'Thiếu TOOLSHOP_CUSTOMER_PASSWORD (đặt trên dòng lệnh hoặc .env cục bộ)');
  test.beforeEach(({}, testInfo) => {
    const reason = lockoutBlockReason(testInfo);
    testInfo.skip(reason !== null, reason ?? '');
  });

  /** Opening step of TC-016 → 018: correct login of customer2 sets the counter to 0 (Q11); refused = environment. */
  async function resetCustomer2(freshLogin: () => Promise<LoginPage>) {
    const out = await correctLogin(freshLogin, users.customer2);
    expect(out.url, 'Lỗi môi trường: customer2 không đăng nhập đúng được, cần seed (không tính bug)').toMatch(ACCOUNT_URL);
  }

  /** One wrong attempt of `email` with TD-03 in a new session. */
  async function wrongAttempt(freshLogin: () => Promise<LoginPage>, email: string, shot?: (lp: LoginPage) => Promise<void>) {
    const lp = await freshLogin();
    const out = await outcomeOf(lp, await lp.login(email, loginData.wrongPassword()));
    if (shot) await shot(lp);
    await lp.page.context().close();
    return out;
  }

  test('TC-016 customer2 sai mật khẩu và email không tồn tại cho cùng phản hồi', { tag: ['@AC-4', '@AC-6', '@lockout'] }, async ({ request, freshLogin, evidence }) => {
    test.setTimeout(240_000); // seed (up to 180 s) + 4 sessions
    await test.step('Seed lần 1 (Q21, Q22)', () => seedLockoutData(request, test.info()));
    await resetCustomer2(freshLogin);

    const known = await wrongAttempt(freshLogin, users.customer2.email, (lp) =>
      evidence.shot('customer2 sai mật khẩu', { page: lp.page, highlight: lp.generalError, note: 'Nguyên văn MSG-01' }),
    );
    expect.soft(known.message, 'bước 1: nguyên văn MSG-01').toBe(messages.invalidCredentials);
    expect.soft(known.url, 'bước 1: URL vẫn /#/auth/login').toMatch(LOGIN_URL);

    const unknown = await wrongAttempt(freshLogin, loginData.unknownAc6(), (lp) =>
      evidence.shot('Email không tồn tại', { page: lp.page, highlight: lp.generalError, note: 'Phải giống hệt bước 1' }),
    );
    expect.soft(unknown.message, 'bước 2: nguyên văn MSG-01').toBe(messages.invalidCredentials);
    expect.soft(unknown.message, 'hai thông báo giống hệt từng chữ (Q13)').toBe(known.message);
    expect.soft(unknown.status, 'hai response cùng mã trạng thái (Q13)').toBe(known.status);
    expect.soft(unknown.body, 'hai response cùng body (Q13)').toBe(known.body);

    const reset = await correctLogin(freshLogin, users.customer2);
    expect(reset.url, 'bước 3: đăng nhập đúng customer2 vào /#/account').toMatch(ACCOUNT_URL);
  });

  test('TC-017 Biên khoá: 2 lần sai chưa khoá; đăng nhập đúng đặt lại bộ đếm', { tag: ['@AC-5', '@lockout'] }, async ({ freshLogin, evidence }) => {
    test.setTimeout(90_000);
    await resetCustomer2(freshLogin);
    const twoWrong = async (label: string) => {
      const lp = await freshLogin();
      for (const n of [1, 2]) {
        const attempt = await lp.login(users.customer2.email, loginData.wrongPassword());
        expect(attempt.exchanges, 'mỗi lần bấm Login gửi đúng 1 POST /users/login').toHaveLength(1);
        // Review L2: same page, so the message of attempt 1 may still show while attempt 2 renders: retrying
        // assertions, plus the response body of THIS attempt, which no earlier attempt can mask
        await expect.soft(lp.generalError, `${label}, lần sai ${n}: nguyên văn MSG-01`).toHaveText(messages.invalidCredentials);
        await expect.soft(lp.generalError, `${label}, lần sai ${n}: không có chữ locked`).not.toHaveText(messageCriteria.locked);
        expect.soft(attempt.exchanges[0].body, `${label}, lần sai ${n}: response không có chữ locked`).not.toMatch(messageCriteria.locked);
      }
      await evidence.shot(`${label}: sau 2 lần sai`, { page: lp.page, highlight: lp.generalError, note: 'MSG-01, chưa khoá' });
      await lp.page.context().close();
    };
    const right = async (label: string) => {
      const out = await correctLogin(freshLogin, users.customer2);
      expect.soft(out.url, `${label}: URL /#/account`).toMatch(ACCOUNT_URL);
      expect.soft(is2xx(out.status), `${label}: POST /users/login trả 2xx (thực tế ${out.status})`).toBe(true);
      expect.soft(out.token, `${label}: có access_token`).toMatch(/^\S+$/);
    };
    await test.step('Bước 1: sai 2 lần', () => twoWrong('Bước 1'));
    await test.step('Bước 2: đăng nhập đúng (2 lần sai chưa khoá)', () => right('Bước 2'));
    await test.step('Bước 3: sai thêm 2 lần', () => twoWrong('Bước 3'));
    await test.step('Bước 4: đăng nhập đúng (bộ đếm đã đặt lại)', () => right('Bước 4'));
  });

  test('TC-018 Khoá sau đúng 3 lần sai; lần sai thứ 4 và đăng nhập đúng sau khoá; phản hồi giống email không tồn tại', { tag: ['@AC-5', '@AC-6', '@AC-7', '@BUG-01', '@lockout'] }, async ({ freshLogin, evidence }) => {
    test.setTimeout(120_000); // 10 sessions × ~3 s + soft checks, +30 %
    await resetCustomer2(freshLogin);
    const shotOf = (name: string) => (lp: LoginPage) => evidence.shot(name, { page: lp.page, highlight: lp.generalError, note: 'Xem thông báo của lần gửi này' });

    const c2: Outcome[] = [];
    await test.step('TVP-011: 3 lần sai liên tiếp, lần 3 bị khoá', async () => {
      for (const n of [1, 2, 3]) c2.push(await wrongAttempt(freshLogin, users.customer2.email, shotOf(`customer2 sai lần ${n}`)));
      for (const n of [0, 1]) {
        expect.soft(c2[n].message, `lần sai ${n + 1}: nguyên văn MSG-01 ${CORRECT}`).toBe(messages.invalidCredentials);
        expect.soft(c2[n].message, `lần sai ${n + 1}: không có chữ locked ${CORRECT}`).not.toMatch(messageCriteria.locked);
      }
      expect.soft(c2[2].message, 'lần sai 3: thông báo khoá có chữ locked (MSG-04)').toMatch(messageCriteria.locked);
    });
    await test.step('TVP-025: lần sai thứ 4 vẫn báo khoá', async () => {
      c2.push(await wrongAttempt(freshLogin, users.customer2.email, shotOf('customer2 sai lần 4')));
      expect.soft(c2[3].message, 'lần sai 4: thông báo khoá có chữ locked (MSG-04)').toMatch(messageCriteria.locked);
    });
    await test.step('TVP-012: đăng nhập đúng sau khoá bị từ chối', async () => {
      const lp = await freshLogin();
      const attempt = await lp.login(users.customer2.email, passwordOf(users.customer2));
      await evidence.shot('Đăng nhập đúng sau khoá', { page: lp.page, note: 'Phải bị từ chối, không vào /#/account' });
      expect.soft(lp.page.url(), 'đăng nhập đúng sau khoá: không vào /#/account').not.toMatch(ACCOUNT_URL);
      expect.soft(anyToken(attempt), 'đăng nhập đúng sau khoá: không có access_token').toBe(false);
      await lp.page.context().close();
    });
    await test.step('TVP-024: email không tồn tại nhận phản hồi giống hệt customer2', async () => {
      const email = loginData.unknownLock();
      for (const n of [0, 1, 2, 3]) {
        const u = await wrongAttempt(freshLogin, email, n === 2 ? shotOf('TD-10 lần 3') : undefined);
        expect.soft(u.message, `TD-10 lần ${n + 1}: thông báo giống customer2 ${CORRECT}`).toBe(c2[n].message);
        expect.soft(u.status, `TD-10 lần ${n + 1}: mã trạng thái giống customer2 ${CORRECT}`).toBe(c2[n].status);
        expect.soft(u.body, `TD-10 lần ${n + 1}: body giống customer2 ${CORRECT}`).toBe(c2[n].body);
      }
    });
    await test.step('TVP-015: thông báo khoá là câu tiếng Anh', async () => {
      for (const n of [2, 3]) expect.soft(isLatinScript(c2[n].message), `lần sai ${n + 1}: "${c2[n].message}" chỉ chữ Latin (RN-02)`).toBe(true);
      test.info().annotations.push({ type: 'M2', description: `Thông báo lần sai 3, 4: ${c2[2].message} | ${c2[3].message}` });
    });
    gateThenFail('BUG-01: không khoá sau 3 lần sai, đăng nhập đúng sau đó vẫn vào được');
  });

  test('TC-019 Bấm Login hai lần nhanh khi sai mật khẩu: mỗi request tới server tính 1 lần', { tag: ['@AC-5', '@BUG-01', '@lockout'] }, async ({ request, freshLogin, evidence }) => {
    test.setTimeout(240_000); // seed (up to 180 s) + 2 sessions
    await test.step('Seed lần 2 (Q21, Q22)', () => seedLockoutData(request, test.info()));

    /*
     * Review L2: every check of a message runs right after its own attempt, with retrying assertions (a message of the
     * previous attempt on the same page may still show while the new one renders); bodies are those of this attempt.
     */
    let total = 0;
    const checkUpToTwo = async (lp: LoginPage, attempt: LoginAttempt) => {
      await expect.soft(lp.generalError, `sau request sai thứ ${total}: nguyên văn MSG-01 ${CORRECT}`).toHaveText(messages.invalidCredentials);
      for (const e of attempt.exchanges) expect.soft(e.body, `request sai tới thứ ${total}: body không có chữ locked ${CORRECT}`).not.toMatch(messageCriteria.locked);
    };

    const lp1 = await freshLogin();
    await lp1.fill(users.customer2.email, loginData.wrongPassword());
    const dbl = await lp1.submit('dblclick');
    const n = dbl.exchanges.length;
    observe(`TC-019: bấm đúp gửi N = ${n} POST /users/login`);
    expect([1, 2], 'bấm đúp gửi 1 hoặc 2 request').toContain(n);
    total += n;
    await checkUpToTwo(lp1, dbl);
    await evidence.shot('Sau bấm đúp', { page: lp1.page, highlight: lp1.generalError, note: `N = ${n} request` });
    await lp1.page.context().close();

    const lp2 = await freshLogin();
    while (total < 3) {
      const attempt = await lp2.login(users.customer2.email, loginData.wrongPassword());
      expect(attempt.exchanges, 'mỗi lần bấm Login gửi đúng 1 POST /users/login').toHaveLength(1);
      total += 1;
      if (total < 3) {
        await checkUpToTwo(lp2, attempt);
      } else {
        observe(`TC-019: request sai thứ 3 trả ${attempt.exchanges[0].status} ${attempt.exchanges[0].body.slice(0, 200)}`);
        await expect
          .soft(lp2.generalError, 'request sai thứ 3 (tính cả N request bấm đúp): thông báo khoá có chữ locked (MSG-04)')
          .toHaveText(messageCriteria.locked);
      }
    }
    await evidence.shot('Request sai thứ 3', { page: lp2.page, highlight: lp2.generalError, note: 'Phải là thông báo khoá' });
    await lp2.page.context().close();

    gateThenFail('BUG-01: không khoá ở request sai thứ 3');
  });
});
