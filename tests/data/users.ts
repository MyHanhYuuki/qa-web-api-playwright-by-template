/** Test accounts: names and roles only. Passwords come from the environment (C-39), never from files. */
export const users = {
  customer: { email: 'customer@practicesoftwaretesting.com', passwordEnv: 'TOOLSHOP_CUSTOMER_PASSWORD' },
  /** Dedicated account for lockout tests (HITL #0 Q5); do not use it for other tests. */
  customer2: { email: 'customer2@practicesoftwaretesting.com', passwordEnv: 'TOOLSHOP_CUSTOMER_PASSWORD' },
} as const;

export type TestUser = (typeof users)[keyof typeof users];

/** Password of a test account, read from its environment variable (PW-06). Specs skip with a reason when it is unset. */
export function passwordOf(user: TestUser): string {
  const value = process.env[user.passwordEnv];
  if (!value) throw new Error(`Thiếu biến môi trường ${user.passwordEnv} (đặt trên dòng lệnh hoặc .env cục bộ).`);
  return value;
}

/** Id of this run (per worker process): keeps generated e-mails unique between test cases and runs (test-data.md). */
export const runId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

const randomChars = (n: number) =>
  Array.from({ length: n }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]).join('');

/** Generated data of feature toolshop-login-screen (test-data.md TD-03 → TD-13). */
export const loginData = {
  /** TD-03: `wrong-` + 8 random characters, never equal to a real password. */
  wrongPassword(): string {
    const real = Object.values(users).map((u) => process.env[u.passwordEnv]);
    let pwd = `wrong-${randomChars(8)}`;
    while (real.includes(pwd)) pwd = `wrong-${randomChars(8)}`;
    return pwd;
  },
  /** TD-04 unknown e-mail (AC-4), one per test case. */
  unknownAc4: () => `qa-ac4-${runId}@example.com`,
  /** TD-05 e-mail without @. */
  noAt: () => `abc${runId}`,
  /** TD-06 malformed e-mail variants: no domain, a space, two @. */
  malformed: () => [`user${runId}@`, `us er${runId}@example.com`, `user${runId}@@example.com`],
  /** TD-07 fake token written into the token key. */
  fakeToken: 'fake-token-qa',
  /** TD-09 unknown e-mail (AC-6). */
  unknownAc6: () => `qa-ac6-${runId}@example.com`,
  /** TD-10 unknown e-mail (AC-5 × AC-6). */
  unknownLock: () => `qa-lock-${runId}@example.com`,
  /** TD-11 valid e-mail, empty password (AC-2). */
  requiredEmail: () => `qa-required-${runId}@example.com`,
  /** TD-12 unknown e-mail (AC-7). */
  unknownAc7: () => `qa-ac7-${runId}@example.com`,
  /** TD-13 e-mail without @, own copy for TC-015. */
  noAtI18n: () => `abc-i18n-${runId}`,
};
