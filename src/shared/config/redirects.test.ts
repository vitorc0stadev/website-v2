import { describe, expect, it } from 'vitest';

import { localeRedirects } from '@/shared/config/redirects';

describe('locale redirects', () => {
  it('maps legacy locale paths to the new routes', () => {
    expect(localeRedirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: '/en', destination: '/', permanent: true }),
        expect.objectContaining({ source: '/en-US', destination: '/', permanent: true }),
        expect.objectContaining({ source: '/pt', destination: '/pt-BR', permanent: true }),
        expect.objectContaining({ source: '/br', destination: '/pt-BR', permanent: true }),
      ]),
    );
  });
});
