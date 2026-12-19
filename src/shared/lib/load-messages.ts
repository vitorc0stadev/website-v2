import { promises as fs } from 'node:fs';
import path from 'node:path';

import type { AppLocale } from '@/i18n/routing';

const NAMESPACES = [
  'menu',
  'hero',
  'about',
  'skills',
  'portfolio',
  'experience',
  'footer',
  'metadata',
] as const;

function messagesRoot(): string {
  const visualParity = process.env.VISUAL_PARITY === '1';
  const isProductionVercel = process.env.VERCEL_ENV === 'production';

  if (visualParity && !isProductionVercel) {
    return path.join(process.cwd(), 'tests/visual/legacy-messages');
  }

  return path.join(process.cwd(), 'messages');
}

export async function loadMessages(locale: AppLocale): Promise<Record<string, unknown>> {
  const root = messagesRoot();
  const messages: Record<string, unknown> = {};

  await Promise.all(
    NAMESPACES.map(async (namespace) => {
      const filePath = path.join(root, locale, `${namespace}.json`);
      const raw = await fs.readFile(filePath, 'utf8');
      messages[namespace] = JSON.parse(raw) as unknown;
    }),
  );

  return messages;
}

export { NAMESPACES };
