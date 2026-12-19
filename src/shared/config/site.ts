export const siteConfig = {
  name: 'Vitor Costa',
  url: 'https://vitorcosta.dev',
  occupation: {
    'en-US': 'Front-end Developer',
    'pt-BR': 'Desenvolvedor Front-end',
  },
} as const;

export type SiteLocale = keyof typeof siteConfig.occupation;
