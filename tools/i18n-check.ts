import { promises as fs } from 'node:fs';
import path from 'node:path';

const LOCALES = ['en-US', 'pt-BR'] as const;
const ROOTS = ['messages', 'tests/visual/legacy-messages'] as const;

function collectKeys(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => collectKeys(item, `${prefix}[${String(index)}]`));
  }

  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, nested]) =>
      collectKeys(nested, prefix ? `${prefix}.${key}` : key),
    );
  }

  return prefix ? [prefix] : [];
}

function collectIcuParams(value: unknown): Set<string> {
  const params = new Set<string>();
  const walk = (node: unknown) => {
    if (typeof node === 'string') {
      for (const match of node.matchAll(/\{(\w+)\}/g)) {
        const name = match[1];
        if (name) {
          params.add(name);
        }
      }
      return;
    }
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    if (node && typeof node === 'object') {
      Object.values(node as Record<string, unknown>).forEach(walk);
    }
  };
  walk(value);
  return params;
}

async function readJson(filePath: string): Promise<unknown> {
  return JSON.parse(await fs.readFile(filePath, 'utf8')) as unknown;
}

async function main() {
  const errors: string[] = [];

  for (const root of ROOTS) {
    const localeDirs = await Promise.all(
      LOCALES.map(async (locale) => {
        const dir = path.join(process.cwd(), root, locale);
        const files = (await fs.readdir(dir)).filter((name) => name.endsWith('.json')).sort();
        return { locale, dir, files };
      }),
    );

    const [base, other] = localeDirs;
    if (!base || !other) {
      throw new Error('Expected two locales');
    }

    if (base.files.join() !== other.files.join()) {
      errors.push(`[${root}] namespace files differ between locales`);
    }

    for (const file of base.files) {
      const baseJson = await readJson(path.join(base.dir, file));
      const otherJson = await readJson(path.join(other.dir, file));
      const baseKeys = collectKeys(baseJson).sort();
      const otherKeys = collectKeys(otherJson).sort();
      if (baseKeys.join() !== otherKeys.join()) {
        errors.push(`[${root}/${file}] keys differ between ${base.locale} and ${other.locale}`);
      }

      const baseParams = collectIcuParams(baseJson);
      const otherParams = collectIcuParams(otherJson);
      for (const param of baseParams) {
        if (!otherParams.has(param)) {
          errors.push(`[${root}/${file}] ICU param {${param}} missing in ${other.locale}`);
        }
      }
      for (const param of otherParams) {
        if (!baseParams.has(param)) {
          errors.push(`[${root}/${file}] ICU param {${param}} missing in ${base.locale}`);
        }
      }
    }
  }

  // Compare keys between messages and legacy-messages for each locale
  for (const locale of LOCALES) {
    const messagesDir = path.join(process.cwd(), 'messages', locale);
    const legacyDir = path.join(process.cwd(), 'tests/visual/legacy-messages', locale);
    const messageFiles = (await fs.readdir(messagesDir)).filter((n) => n.endsWith('.json')).sort();
    const legacyFiles = (await fs.readdir(legacyDir)).filter((n) => n.endsWith('.json')).sort();

    if (messageFiles.join() !== legacyFiles.join()) {
      errors.push(`[${locale}] namespace files differ between messages and legacy-messages`);
    }

    for (const file of messageFiles) {
      const messageJson = await readJson(path.join(messagesDir, file));
      const legacyJson = await readJson(path.join(legacyDir, file));
      const messageKeys = collectKeys(messageJson).sort();
      const legacyKeys = collectKeys(legacyJson).sort();
      if (messageKeys.join() !== legacyKeys.join()) {
        errors.push(`[${locale}/${file}] keys differ between messages and legacy-messages`);
      }

      const messageParams = collectIcuParams(messageJson);
      const legacyParams = collectIcuParams(legacyJson);
      for (const param of messageParams) {
        if (!legacyParams.has(param)) {
          errors.push(`[${locale}/${file}] ICU param {${param}} missing in legacy-messages`);
        }
      }
      for (const param of legacyParams) {
        if (!messageParams.has(param)) {
          errors.push(`[${locale}/${file}] ICU param {${param}} missing in messages`);
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  console.log('i18n:check passed');
}

void main();
