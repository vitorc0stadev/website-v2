import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, '../..');
const casesDir = path.join(__dirname, 'cases');
const cases = readdirSync(casesDir).filter((name) => !name.startsWith('.'));

let failed = false;

for (const name of cases) {
  const target = path.join(casesDir, name);
  const result = spawnSync(
    'pnpm',
    [
      'exec',
      'eslint',
      '--config',
      'tools/lint-fixtures/eslint.config.mjs',
      target,
      '--max-warnings',
      '0',
      '--no-ignore',
    ],
    {
      encoding: 'utf8',
      cwd: repoRoot,
    },
  );

  if (result.status === 0) {
    console.error(`Fixture "${name}" was expected to fail ESLint but passed.`);
    if (result.stdout) {
      console.error(result.stdout);
    }
    failed = true;
  } else {
    console.log(`Fixture "${name}" correctly failed ESLint.`);
  }
}

if (failed) {
  process.exit(1);
}

console.log('lint:fixtures passed');
