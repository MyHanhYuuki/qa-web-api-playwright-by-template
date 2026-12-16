/** Test accounts: names and roles only. Passwords come from the environment (C-39), never from files. */
export const users = {
  customer: { email: 'customer@practicesoftwaretesting.com', passwordEnv: 'TOOLSHOP_CUSTOMER_PASSWORD' },
  /** Dedicated account for lockout tests (HITL #0 Q5); do not use it for other tests. */
  customer2: { email: 'customer2@practicesoftwaretesting.com', passwordEnv: 'TOOLSHOP_CUSTOMER_PASSWORD' },
} as const;
