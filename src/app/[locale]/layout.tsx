import { GoogleTagManager } from '@next/third-parties/google';
import { Poppins } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { type ReactNode } from 'react';

import { routing, type AppLocale } from '@/i18n/routing';
import {
  getAlternateOpenGraphLocale,
  getLocaleUrl,
  getOpenGraphLocale,
  siteConfig,
} from '@/shared/config/site';
import { notFound } from '@/shared/lib/not-found';
import { buildPersonJsonLd, serializeJsonLd } from '@/shared/lib/person-json-ld';
import '@/shared/styles/globals.scss';
import { ThemeProvider } from '@/shared/ui/ThemeProvider/ThemeProvider';

import type { Metadata, Viewport } from 'next';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

function isAppLocale(locale: string): locale is AppLocale {
  return (routing.locales as readonly string[]).includes(locale);
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: siteConfig.themeColor.light },
    { media: '(prefers-color-scheme: dark)', color: siteConfig.themeColor.dark },
  ],
};

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isAppLocale(localeParam)) {
    return {};
  }

  const locale = localeParam;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  const title = t('title');
  const description = t('description');
  const canonicalUrl = getLocaleUrl(locale);
  const openGraphLocale = getOpenGraphLocale(locale);
  const alternateLocale = getAlternateOpenGraphLocale(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    keywords: siteConfig.keywords.split(', '),
    formatDetection: {
      telephone: false,
    },
    icons: {
      icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-US': '/',
        'pt-BR': '/pt-BR',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: siteConfig.openGraphTitle,
      siteName: siteConfig.name,
      description,
      locale: openGraphLocale,
      alternateLocale: [alternateLocale],
      images: [
        {
          url: siteConfig.ogImage.url,
          width: siteConfig.ogImage.width,
          height: siteConfig.ogImage.height,
          type: siteConfig.ogImage.type,
        },
      ],
    },
    twitter: {
      card: 'summary',
      title: siteConfig.openGraphTitle,
      description,
      images: [siteConfig.ogImage.url],
    },
    other: {
      'twitter:url': canonicalUrl,
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const personJsonLd = buildPersonJsonLd(locale);

  return (
    <html lang={locale} className={poppins.variable} suppressHydrationWarning>
      <GoogleTagManager gtmId={siteConfig.gtmId} />
      <body className={poppins.className}>
        <script
          type="application/ld+json"
          // JSON-LD is serialized with `<` escaped; required for Person schema.
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
        />
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
