import { test, expect } from './fixtures';

/**
 * Smoke check + seed for Playwright MCP (planner_setup_page): the Toolshop web app answers at baseURL
 * and shows its own home page, so a wrong BASE_URL fails here (C-02).
 */
test('seed: Toolshop web is reachable @smoke', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok(), 'trang chủ trả mã 2xx').toBeTruthy();
  await expect(page).toHaveTitle(/Practice Software Testing|Toolshop/i);
});
