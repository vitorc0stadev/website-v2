import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

const TAILWIND_COLORS: Record<string, string> = {
  primary: '#5480f2',
  'primary-dark': '#2961ef',
  'primary-light': '#7ea0f8',
  black: '#545353',
  'black-2': '#424242',
  'gray-100': '#f9f9f9',
  'gray-200': '#f0f0f0',
  'gray-300': '#e5e5e5',
  'gray-400': '#d3d3d3',
  'gray-500': '#b3b3b3',
  'gray-600': '#777777',
  white: '#ffffff',
  'white-2': '#f4f4f4',
  'additional-1': '#b658ff',
  success: '#2FCB5A',
};

function parseScssVariables(source: string): Record<string, string> {
  const result: Record<string, string> = {};
  const regex = /\$([a-z0-9-]+):\s*([^;]+);/gi;
  for (const match of source.matchAll(regex)) {
    const key = match[1];
    const value = match[2];
    if (key && value) {
      result[key] = value.trim();
    }
  }
  return result;
}

describe('design tokens', () => {
  it('keeps SCSS variables aligned with Tailwind colors', () => {
    const scssPath = path.join(process.cwd(), 'src/shared/styles/abstracts/_variables.scss');
    const scss = parseScssVariables(fs.readFileSync(scssPath, 'utf8'));
    const twPath = path.join(process.cwd(), 'tailwind.config.ts');
    const twSource = fs.readFileSync(twPath, 'utf8');

    for (const [key, value] of Object.entries(TAILWIND_COLORS)) {
      expect(scss[key]?.toLowerCase()).toBe(value.toLowerCase());
      expect(twSource.toLowerCase()).toContain(value.toLowerCase());
    }
  });
});
