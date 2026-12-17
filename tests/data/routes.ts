/**
 * Routes of the account area (test-data.md TD-08), read on the live site at step 3 from the user menu and the routes of
 * `/#/account` while logged in as TD-01. Used by TC-005 (logged-out access control).
 */
export const accountRoutes = {
  /** Account page (TC-005 step 1). */
  home: '/#/account',
  /**
   * TD-08: sub-pages of the account page (TC-005 step 2). The last one has a URL parameter: invoice id 7 belongs to the
   * seeded customer (TD-01 has invoices 7, 6, 5, 4, 2; detail heading "General Information").
   */
  subPages: ['/#/account/favorites', '/#/account/profile', '/#/account/invoices', '/#/account/messages', '/#/account/invoices/7'],
  /** Heading of the invoice detail page, a page-content marker that must not show when logged out. */
  invoiceDetailHeading: 'General Information',
} as const;
