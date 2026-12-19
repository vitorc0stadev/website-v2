import { expect, test, type Page } from '@playwright/test';

const SITE_URL = 'https://vitorcosta.dev';
const TITLE = 'Vitor Costa | Website';
const OG_TITLE = 'Vitor Costa - Dev Front-end';
const DESCRIPTION_EN = "Hi, my name is Vitor Costa, I'm a Front-end Dev.";
const DESCRIPTION_PT = 'Olá, meu nome é Vitor Costa, sou Dev Front-end.';

async function expectSeoShell(
  page: Page,
  options: {
    path: string;
    description: string;
    ogLocale: 'en_US' | 'pt_BR';
    ogLocaleAlternate: 'en_US' | 'pt_BR';
    canonical: string;
    jobTitle: string;
  },
) {
  await page.goto(options.path);

  await expect(page).toHaveTitle(TITLE);

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    options.description,
  );

  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', OG_TITLE);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    options.description,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    options.canonical,
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
    'content',
    options.ogLocale,
  );
  await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute(
    'content',
    options.ogLocaleAlternate,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    `${SITE_URL}/icon.png`,
  );

  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', OG_TITLE);
  await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute(
    'content',
    options.description,
  );
  await expect(page.locator('meta[name="twitter:url"]')).toHaveAttribute(
    'content',
    options.canonical,
  );

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', options.canonical);

  const hreflangs = page.locator('link[rel="alternate"][hreflang]');
  await expect(hreflangs).toHaveCount(3);
  await expect(page.locator('link[rel="alternate"][hreflang="en-US"]')).toHaveAttribute(
    'href',
    expect.stringMatching(/vitorcosta\.dev\/?$/),
  );
  await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveAttribute(
    'href',
    expect.stringMatching(/vitorcosta\.dev\/pt-BR\/?$/),
  );
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    expect.stringMatching(/vitorcosta\.dev\/?$/),
  );

  const viewport = page.locator('meta[name="viewport"]');
  await expect(viewport).toHaveAttribute('content', /width=device-width/);
  await expect(viewport).toHaveAttribute('content', /initial-scale=1/);
  await expect(viewport).not.toHaveAttribute('content', /maximum-scale/i);
  await expect(viewport).not.toHaveAttribute('content', /user-scalable\s*=\s*no/i);

  const jsonLdRaw = await page
    .locator('script[type="application/ld+json"]')
    .first()
    .evaluate((element) => (element as HTMLScriptElement).text);
  const jsonLd = JSON.parse(jsonLdRaw) as {
    '@type'?: string;
    name?: string;
    jobTitle?: string;
    email?: string;
    sameAs?: string[];
  };
  expect(jsonLd['@type']).toBe('Person');
  expect(jsonLd.name).toBe('Vitor Costa');
  expect(jsonLd.jobTitle).toBe(options.jobTitle);
  expect(jsonLd.email).toBe('vitorcostacontato588@gmail.com');
  expect(jsonLd.sameAs?.length).toBeGreaterThan(0);

  // @next/third-parties injects GTM via next/script after hydration.
  await expect(page.locator('script[src*="GTM-MLDRZ8Z"]')).toBeAttached();
  await expect(page.locator('link[rel="preload"][href*="GTM-MLDRZ8Z"]')).toBeAttached();

  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.ico');
}

test.describe('SEO and analytics', () => {
  test('renders English metadata on /', async ({ page }) => {
    await expectSeoShell(page, {
      path: '/',
      description: DESCRIPTION_EN,
      ogLocale: 'en_US',
      ogLocaleAlternate: 'pt_BR',
      canonical: SITE_URL,
      jobTitle: 'Front-end Developer',
    });
  });

  test('renders Portuguese metadata on /pt-BR', async ({ page }) => {
    await expectSeoShell(page, {
      path: '/pt-BR',
      description: DESCRIPTION_PT,
      ogLocale: 'pt_BR',
      ogLocaleAlternate: 'en_US',
      canonical: `${SITE_URL}/pt-BR`,
      jobTitle: 'Desenvolvedor Front-end',
    });
  });

  test('permanently redirects /en to /', async ({ request }) => {
    const response = await request.get('/en', { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe('/');
  });

  test('serves robots.txt and sitemap.xml', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.ok()).toBeTruthy();
    const robotsBody = await robots.text();
    expect(robotsBody).toContain('User-Agent: *');
    expect(robotsBody).toContain('Allow: /');
    expect(robotsBody).toContain('Sitemap: https://vitorcosta.dev/sitemap.xml');

    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.ok()).toBeTruthy();
    const sitemapBody = await sitemap.text();
    expect(sitemapBody).toContain('https://vitorcosta.dev');
    expect(sitemapBody).toContain('https://vitorcosta.dev/pt-BR');
    expect(sitemapBody).toContain('hreflang="en-US"');
    expect(sitemapBody).toContain('hreflang="pt-BR"');
    expect(sitemapBody).toContain('hreflang="x-default"');
  });
});
