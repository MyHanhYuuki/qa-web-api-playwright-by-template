import { execFileSync } from 'node:child_process';
import { expect, type APIRequestContext, type TestInfo } from '@playwright/test';
import { isAllowedUrl } from './target-guard';
import { apiBaseUrl } from './toolshop-api';

/*
 * Data reset of the local Toolshop for the @lockout group only (Q21, Q22, intake.md "Chốt HITL #0 (bổ sung 2)").
 * The command is fixed: no part of it comes from data or the environment. It runs without a shell.
 */
const SEED_ARGS = ['--context', 'default', 'exec', 'pst-laravel-api-1', 'php', 'artisan', 'migrate:fresh', '--seed', '--force'] as const;
const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);
const LOCKOUT_TAG = '@lockout';
/**
 * Review N3: variables that would send the docker CLI to another daemon than the local one (where the container
 * behind 127.0.0.1:8091 runs). They are dropped from the environment of the seed command; the command stays fixed.
 */
const DROPPED_DOCKER_ENV = ['DOCKER_HOST', 'DOCKER_CONTEXT'] as const;

function localDockerEnv(): { env: NodeJS.ProcessEnv; dropped: string[] } {
  const env = { ...process.env };
  const dropped = DROPPED_DOCKER_ENV.filter((k) => env[k] !== undefined);
  for (const k of DROPPED_DOCKER_ENV) delete env[k];
  return { env, dropped };
}

/**
 * Why the @lockout group must not run here, or null. Checked before every test of the group:
 * never on CI; API must be the approved loopback target on port 8091; one worker (the seed wipes data and tokens of
 * any test running at the same time).
 */
export function lockoutBlockReason(testInfo: TestInfo): string | null {
  if (process.env.CI) return 'Q22: nhóm @lockout không chạy trên CI (cần seed lại Toolshop cục bộ).';
  const api = new URL(apiBaseUrl());
  if (!LOOPBACK.has(api.hostname) || api.port !== '8091' || !isAllowedUrl(api.origin)) {
    return `Q22: API ${api.origin} không phải Toolshop cục bộ loopback cổng 8091; không seed được.`;
  }
  if (testInfo.config.workers !== 1) {
    return 'Q22: nhóm @lockout chạy riêng, 1 worker: npx playwright test <spec> --project=chromium --grep @lockout --workers=1.';
  }
  return null;
}

/**
 * Runs the fixed seed command once, waits until `/status` answers 200 and logs time + exit code (console and test
 * annotation `seed`, kept in the run results). Docker missing → the test is skipped with the reason (Q22, not a bug);
 * a non-zero exit code is an environment error (red, not a bug).
 */
export async function seedLockoutData(request: APIRequestContext, testInfo: TestInfo): Promise<void> {
  if (!testInfo.tags.includes(LOCKOUT_TAG)) throw new Error('Q22: chỉ test của nhóm @lockout được seed.');
  const blocked = lockoutBlockReason(testInfo);
  if (blocked) throw new Error(`Seed bị chặn: ${blocked}`);

  const started = new Date();
  let exitCode = 0;
  let output = '';
  const { env, dropped } = localDockerEnv();
  try {
    output = execFileSync('docker', SEED_ARGS, { encoding: 'utf8', timeout: 180_000, stdio: ['ignore', 'pipe', 'pipe'], env });
  } catch (e) {
    const err = e as NodeJS.ErrnoException & { status?: number | null; stderr?: string };
    if (err.code === 'ENOENT') testInfo.skip(true, 'Q22: không có lệnh docker trên máy; bỏ qua nhóm @lockout (lỗi môi trường, không tính bug).');
    exitCode = err.status ?? -1;
    output = String(err.stderr ?? err.message);
  }
  const seconds = ((Date.now() - started.getTime()) / 1000).toFixed(1);
  const envNote = `env: ${DROPPED_DOCKER_ENV.join(', ')} bỏ${dropped.length ? ` (đã đặt: ${dropped.join(', ')})` : ''}`;
  const line = `${started.toISOString()} docker ${SEED_ARGS.join(' ')} → exit ${exitCode} (${seconds} s; ${envNote})`;
  console.log(`[seed] ${testInfo.title.split(' ')[0]}: ${line}`);
  testInfo.annotations.push({ type: 'seed', description: line });
  await testInfo.attach('seed-log', { body: `${line}\n\n${output.slice(-4000)}`, contentType: 'text/plain' });
  if (exitCode !== 0) throw new Error(`Lỗi môi trường: lệnh seed thoát mã ${exitCode}, không tính bug. ${output.slice(-500)}`);

  const status = `${apiBaseUrl()}/status`;
  await expect
    .poll(async () => (await request.get(status).catch(() => null))?.status() ?? 0, {
      message: `Sau seed, ${status} phải trả 200 (lỗi môi trường nếu không)`,
      timeout: 60_000,
      intervals: [500, 1_000, 2_000],
    })
    .toBe(200);
}
