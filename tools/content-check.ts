import { promises as fs } from 'node:fs';
import path from 'node:path';

const FORBIDDEN = ['skils', 'Itajái', 'Totalpass', 'until the moment'] as const;

async function walk(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.name.endsWith('.json')) {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  const root = path.join(process.cwd(), 'messages');
  const files = await walk(root);
  const errors: string[] = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf8');
    for (const needle of FORBIDDEN) {
      if (content.includes(needle)) {
        errors.push(`${file}: found forbidden string "${needle}"`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  console.log('content:check passed');
}

void main();
