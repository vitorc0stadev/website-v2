import { getRequestConfig } from 'next-intl/server';

import { routing, type AppLocale } from '@/i18n/routing';
import { loadMessages } from '@/shared/lib/load-messages';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as AppLocale)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: await loadMessages(locale as AppLocale),
    timeZone: 'America/Sao_Paulo',
  };
});
