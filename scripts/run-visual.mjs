#!/usr/bin/env node
/**
 * Forwards to Playwright while translating harness flags Playwright does not know:
 *   --section=<name>  → VISUAL_SECTION
 *   --tier=mobile|tablet|desktop → VISUAL_TIER
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const forwarded = [];
const env = { ...process.env };

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--') {
    continue;
  }
  if (arg.startsWith('--section=')) {
    env.VISUAL_SECTION = arg.slice('--section='.length);
    continue;
  }
  if (arg === '--section') {
    env.VISUAL_SECTION = args[i + 1];
    i += 1;
    continue;
  }
  if (arg.startsWith('--tier=')) {
    env.VISUAL_TIER = arg.slice('--tier='.length);
    continue;
  }
  if (arg === '--tier') {
    env.VISUAL_TIER = args[i + 1];
    i += 1;
    continue;
  }
  forwarded.push(arg);
}

const result = spawnSync(
  'pnpm',
  ['exec', 'playwright', 'test', '--config=playwright.config.ts', ...forwarded],
  {
    cwd: root,
    env,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  },
);

process.exit(result.status ?? 1);
