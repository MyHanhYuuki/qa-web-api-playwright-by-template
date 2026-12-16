import type { APIRequestContext } from '@playwright/test';
import { assertAllowedUrl, loadTargets } from './target-guard';

/** API base URL, same rule as playwright.config.ts: API_BASE_URL, else the second approved target (qa-targets.json). */
export function apiBaseUrl(): string {
  const url = (process.env.API_BASE_URL || loadTargets().targets[1] || '').replace(/\/+$/, '');
  if (!url) throw new Error('Không xác định được API base URL (API_BASE_URL hoặc đích thứ hai của qa-targets.json).');
  assertAllowedUrl(url);
  return url;
}

/**
 * Independent check of a session (PW-33): `GET /users/me` with a bearer token, sent through the guarded `request`
 * fixture (C-47), not through the page.
 */
export async function getMe(request: APIRequestContext, token: string): Promise<{ status: number; email?: string }> {
  const res = await request.get(`${apiBaseUrl()}/users/me`, { headers: { Authorization: `Bearer ${token}` } });
  const body = (await res.json().catch(() => ({}))) as { email?: string };
  return { status: res.status(), email: body.email };
}
