import type { SiteLocale } from '@/shared/config/site';

export type SocialLinkItem = {
  id: 'instagram' | 'linkedin' | 'behance' | 'github' | 'whatsapp' | 'email' | 'resume';
  href: string | ((locale: SiteLocale) => string);
  titleKey: string;
};

export const socials = {
  instagram: 'https://www.instagram.com/vitor_costadev/',
  linkedin: 'https://www.linkedin.com/in/vitor-costaa/',
  behance: 'https://www.behance.net/vitorcosta0',
  github: 'https://github.com/vitorc0stadev/',
  whatsapp: 'https://contate.me/vitorcosta',
  email: 'vitorcostacontato588@gmail.com',
  resume: {
    'en-US': '/curriculo-en.pdf',
    'pt-BR': '/curriculo-pt.pdf',
  },
} as const;

export function getEmailHref(): string {
  return `mailto:${socials.email}`;
}

export function getResumeHref(locale: SiteLocale): string {
  return socials.resume[locale];
}

export const headerSocialLinks = [
  { id: 'instagram' as const, href: socials.instagram, title: 'Instagram' },
  { id: 'linkedin' as const, href: socials.linkedin, title: 'LinkedIn' },
  { id: 'behance' as const, href: socials.behance, title: 'Behance' },
  { id: 'github' as const, href: socials.github, title: 'GitHub' },
];

export const footerSocialLinks = [
  ...headerSocialLinks,
  { id: 'email' as const, href: getEmailHref(), title: socials.email },
  { id: 'whatsapp' as const, href: socials.whatsapp, title: 'WhatsApp' },
];
