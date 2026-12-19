import { getLocaleUrl, siteConfig, type SiteLocale } from '@/shared/config/site';

import type { MetadataRoute } from 'next';

const locales: SiteLocale[] = ['en-US', 'pt-BR'];

export default function sitemap(): MetadataRoute.Sitemap {
  const languageAlternates = {
    'en-US': siteConfig.url,
    'pt-BR': getLocaleUrl('pt-BR'),
    'x-default': siteConfig.url,
  } as const;

  return locales.map((locale) => ({
    url: getLocaleUrl(locale),
    alternates: {
      languages: languageAlternates,
    },
  }));
}
