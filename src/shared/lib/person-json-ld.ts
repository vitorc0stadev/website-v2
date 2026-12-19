import { siteConfig, type SiteLocale } from '@/shared/config/site';
import { socials } from '@/shared/config/socials';

export type PersonJsonLd = {
  '@context': 'https://schema.org';
  '@type': 'Person';
  name: string;
  jobTitle: string;
  url: string;
  email: string;
  sameAs: string[];
};

export function buildPersonJsonLd(locale: SiteLocale): PersonJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: siteConfig.occupation[locale],
    url: siteConfig.url,
    email: socials.email,
    sameAs: [
      socials.instagram,
      socials.linkedin,
      socials.behance,
      socials.github,
      socials.whatsapp,
    ],
  };
}

/** Serialize JSON-LD safely for inline `<script>` (escape `<`). */
export function serializeJsonLd(data: PersonJsonLd): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}
