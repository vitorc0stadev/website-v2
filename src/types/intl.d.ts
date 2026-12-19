type MenuMessages = typeof import('../../messages/en-US/menu.json');
type HeroMessages = typeof import('../../messages/en-US/hero.json');
type AboutMessages = typeof import('../../messages/en-US/about.json');
type SkillsMessages = typeof import('../../messages/en-US/skills.json');
type PortfolioMessages = typeof import('../../messages/en-US/portfolio.json');
type ExperienceMessages = typeof import('../../messages/en-US/experience.json');
type FooterMessages = typeof import('../../messages/en-US/footer.json');
type MetadataMessages = typeof import('../../messages/en-US/metadata.json');

type AppMessages = {
  menu: MenuMessages;
  hero: HeroMessages;
  about: AboutMessages;
  skills: SkillsMessages;
  portfolio: PortfolioMessages;
  experience: ExperienceMessages;
  footer: FooterMessages;
  metadata: MetadataMessages;
};

declare global {
  // next-intl requires an interface merge for IntlMessages
  interface IntlMessages extends AppMessages {}
}

export {};
