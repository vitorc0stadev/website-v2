import { describe, expect, it } from 'vitest';

import {
  getAlternateOpenGraphLocale,
  getLocalePath,
  getLocaleUrl,
  getOpenGraphLocale,
  siteConfig,
} from '@/shared/config/site';

describe('siteConfig', () => {
  it('keeps the production origin and GTM id from the legacy site', () => {
    expect(siteConfig.url).toBe('https://vitorcosta.dev');
    expect(siteConfig.gtmId).toBe('GTM-MLDRZ8Z');
    expect(siteConfig.openGraphTitle).toBe('Vitor Costa - Dev Front-end');
  });

  it('maps locale paths and absolute URLs', () => {
    expect(getLocalePath('en-US')).toBe('/');
    expect(getLocalePath('pt-BR')).toBe('/pt-BR');
    expect(getLocaleUrl('en-US')).toBe('https://vitorcosta.dev');
    expect(getLocaleUrl('pt-BR')).toBe('https://vitorcosta.dev/pt-BR');
  });

  it('maps Open Graph locale codes', () => {
    expect(getOpenGraphLocale('en-US')).toBe('en_US');
    expect(getOpenGraphLocale('pt-BR')).toBe('pt_BR');
    expect(getAlternateOpenGraphLocale('en-US')).toBe('pt_BR');
    expect(getAlternateOpenGraphLocale('pt-BR')).toBe('en_US');
  });
});
