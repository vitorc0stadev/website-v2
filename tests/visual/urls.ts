export type AppKind = 'legacy' | 'next';
export type LocaleCode = 'en-US' | 'pt-BR';

/**
 * Legacy Nuxt and Next invert locale URL prefixes:
 * - legacy `/en` <-> next `/`      (en-US)
 * - legacy `/`   <-> next `/pt-BR` (pt-BR)
 */
export function urlFor(app: AppKind, locale: LocaleCode): string {
  if (app === 'legacy') {
    return locale === 'en-US' ? '/en' : '/';
  }

  return locale === 'en-US' ? '/' : '/pt-BR';
}

/** Cookie value expected by @nuxtjs/i18n on the legacy app. */
export function legacyI18nCookie(locale: LocaleCode): string {
  return locale === 'en-US' ? 'en' : 'br';
}

/** Cookie value used by next-intl / the new app (issue #1 contract). */
export function nextI18nCookie(locale: LocaleCode): string {
  return locale;
}
