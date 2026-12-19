export const siteConfig = {
  name: 'Vitor Costa',
  url: 'https://vitorcosta.dev',
  author: 'Vitor Costa',
  openGraphTitle: 'Vitor Costa - Dev Front-end',
  keywords:
    'front-end, developer, frontend developer, desenvolvedor frontend, vuejs, vue, js, nuxt, nuxtjs, web, site, website, vitor costa, vitor costa dev, vitor costa desenvolvedor, vitor costa front-end, frontend, vitorcosta front-end, vitorcosta desenvolvedor',
  occupation: {
    'en-US': 'Front-end Developer',
    'pt-BR': 'Desenvolvedor Front-end',
  },
  ogImage: {
    url: 'https://vitorcosta.dev/icon.png',
    width: 1000,
    height: 1000,
    type: 'image/png',
  },
  gtmId: 'GTM-MLDRZ8Z',
  themeColor: {
    light: '#f4f4f4',
    dark: '#545353',
  },
} as const;

export type SiteLocale = keyof typeof siteConfig.occupation;

export function getLocalePath(locale: SiteLocale): string {
  return locale === 'en-US' ? '/' : `/${locale}`;
}

export function getLocaleUrl(locale: SiteLocale): string {
  const path = getLocalePath(locale);
  return path === '/' ? siteConfig.url : `${siteConfig.url}${path}`;
}

export function getOpenGraphLocale(locale: SiteLocale): 'en_US' | 'pt_BR' {
  return locale === 'en-US' ? 'en_US' : 'pt_BR';
}

export function getAlternateOpenGraphLocale(locale: SiteLocale): 'en_US' | 'pt_BR' {
  return locale === 'en-US' ? 'pt_BR' : 'en_US';
}
