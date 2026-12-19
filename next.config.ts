import createNextIntlPlugin from 'next-intl/plugin';

import { localeRedirects } from './src/shared/config/redirects';

import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: ['./src/shared/styles'],
  },
  redirects() {
    return Promise.resolve([...localeRedirects]);
  },
};

export default withNextIntl(nextConfig);
