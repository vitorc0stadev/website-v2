import type { AppKind } from './urls';

export type SectionName =
  | 'header'
  | 'hero'
  | 'about'
  | 'skills'
  | 'portfolio'
  | 'experience'
  | 'footer';

export type SectionSelectors = Record<AppKind, string>;

export const SECTIONS: Record<SectionName, SectionSelectors> = {
  header: {
    legacy: 'header.header',
    next: '[data-testid="site-header"]',
  },
  hero: {
    legacy: 'main.home > section.hero',
    next: '[data-testid="hero"]',
  },
  about: {
    legacy: '#aboutme',
    next: '[data-testid="about"]',
  },
  skills: {
    legacy: '#skills',
    next: '[data-testid="skills"]',
  },
  portfolio: {
    legacy: '#portfolio',
    next: '[data-testid="portfolio"]',
  },
  experience: {
    legacy: '#experience',
    next: '[data-testid="experience"]',
  },
  footer: {
    legacy: 'footer.footer',
    next: '[data-testid="site-footer"]',
  },
};

export const SECTION_NAMES = Object.keys(SECTIONS) as SectionName[];

/** Interactive element selectors used for state screenshots. */
export const INTERACTIONS = {
  menuButton: {
    legacy: 'header.header button[title="Menu"]',
    next: '[data-testid="site-header"] button[title="Menu"], [data-testid="site-header"] button[aria-label="Menu"]',
  },
  languageRoot: {
    legacy: 'header.header .language',
    next: '[data-testid="site-header"] [data-testid="locale-switcher"], [data-testid="site-header"] .language',
  },
  languageModal: {
    legacy: 'header.header .language__modal',
    next: '[data-testid="site-header"] .language__modal, [data-testid="locale-switcher-menu"]',
  },
  portfolioCard: {
    legacy: '#portfolio .project',
    next: '[data-testid="portfolio"] .project, [data-testid="portfolio"] [data-testid="portfolio-card"]',
  },
  skillCard: {
    legacy: '#skills .skill-card',
    next: '[data-testid="skills"] .skill-card, [data-testid="skills"] [data-testid="skill-card"]',
  },
  aboutSocialCard: {
    legacy: '#aboutme .about-card',
    next: '[data-testid="about"] .about-card, [data-testid="about"] [data-testid="about-social"]',
  },
} as const satisfies Record<string, SectionSelectors>;
