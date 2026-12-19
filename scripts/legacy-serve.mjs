#!/usr/bin/env node
/**
 * Serves the legacy Nuxt static build on port 8000.
 * Expects `legacy/nuxt/` (created by issue #1). Does not edit legacy sources.
 *
 * Nuxt 2 needs Node 16, or Node >= 17 with NODE_OPTIONS=--openssl-legacy-provider.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const legacyDir = path.join(root, 'legacy', 'nuxt');
const port = process.env.LEGACY_PORT ?? '8000';

if (!fs.existsSync(path.join(legacyDir, 'package.json'))) {
  console.error(
    [
      '[legacy:serve] legacy/nuxt not found.',
      'After issue #1 merges, legacy/nuxt/ is the source of truth.',
      'Until then, point BASELINE_URL at the live portfolio, e.g.:',
      '  BASELINE_URL=https://www.vitorcosta.dev pnpm test:visual:baseline',
    ].join('\n'),
  );
  process.exit(1);
}

const nodeMajor = Number(process.versions.node.split('.')[0]);
const env = { ...process.env };
if (nodeMajor >= 17 && !env.NODE_OPTIONS?.includes('openssl-legacy-provider')) {
  env.NODE_OPTIONS = [env.NODE_OPTIONS, '--openssl-legacy-provider'].filter(Boolean).join(' ');
}

function run(command, args, cwd, inherit = true) {
  const result = spawnSync(command, args, {
    cwd,
    env,
    stdio: inherit ? 'inherit' : 'pipe',
    shell: process.platform === 'win32',
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
  return result;
}

console.log('[legacy:serve] npm ci');
run('npm', ['ci'], legacyDir);

console.log('[legacy:serve] nuxt generate');
run('npx', ['nuxt', 'generate'], legacyDir);

const dist = path.join(legacyDir, 'dist');
if (!fs.existsSync(dist)) {
  console.error('[legacy:serve] dist/ missing after nuxt generate');
  process.exit(1);
}

console.log(`[legacy:serve] serving ${dist} on http://localhost:${port}`);
run('npx', ['--yes', 'serve', '-s', dist, '-l', port, '-n'], root);
