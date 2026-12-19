import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

import avatarSrc from '@/assets/images/avatar60px.png';
import behanceIcon from '@/assets/images/behance.png';
import githubIcon from '@/assets/images/github.png';
import linkedinIcon from '@/assets/images/linkedin.png';
import styles from '@/features/about/components/AboutMe/AboutMe.module.scss';
import { AboutMeCard } from '@/features/about/components/AboutMeCard/AboutMeCard';
import { siteConfig } from '@/shared/config/site';
import { socials } from '@/shared/config/socials';
import { cn } from '@/shared/lib/cn';
import { getDynamicFacts } from '@/shared/lib/dynamic-facts';
import { Reveal } from '@/shared/ui/Reveal/Reveal';

const SOCIAL_CARDS = [
  {
    id: 'github',
    href: socials.github,
    text: 'GitHub',
    icon: githubIcon,
    alt: 'GitHub',
    delay: 200,
    className: 'mr-2 lg:mr-4',
  },
  {
    id: 'linkedin',
    href: socials.linkedin,
    text: 'Linkedin',
    icon: linkedinIcon,
    alt: 'LinkedIn',
    delay: 400,
    className: 'mr-2 lg:mr-4',
  },
  {
    id: 'behance',
    href: socials.behance,
    text: 'Behance',
    icon: behanceIcon,
    alt: 'Behance',
    delay: 600,
  },
] as const;

export async function AboutMe() {
  const t = await getTranslations('about');
  const { age, yearsOfExperience } = getDynamicFacts();

  return (
    <section id="aboutme" data-testid="about" className="about lg:mt-20">
      <div className={styles.wrapper}>
        <div className="container">
          <div className={cn(styles.content, 'rounded-3xl pb-10 pt-8 lg:px-20 lg:pb-20 lg:pt-16')}>
            <Reveal
              as="h2"
              className="mb-4 text-2xl font-semibold text-black-2 dark:text-white lg:mb-8 lg:text-3xl"
            >
              {t('title')}
            </Reveal>

            <Reveal
              as="p"
              className="mb-4 text-sm text-gray-600 dark:text-gray-300 lg:mb-8 lg:text-base"
            >
              {t('description.0', { age, years: yearsOfExperience })}
            </Reveal>

            <Reveal
              as="p"
              className="mb-8 text-sm text-gray-600 dark:text-gray-300 lg:mb-10 lg:text-base"
            >
              {t('description.1')}
            </Reveal>

            <div className="about__infos flex flex-col items-start lg:flex-row lg:items-center">
              <Reveal className={cn(styles.profile, 'mb-4 mr-8 flex items-center lg:mb-0')}>
                <picture className="mr-2 flex overflow-hidden rounded-full border-gray-500 dark:border-white">
                  <Image src={avatarSrc} alt="" width={40} height={40} unoptimized />
                </picture>
                <div className="flex flex-col">
                  <p className="mb-0 text-sm font-semibold text-black-2 dark:text-white">
                    {siteConfig.name}
                  </p>
                  <small className="m-0 whitespace-nowrap text-xs text-gray-500">
                    {t('occupation')}
                  </small>
                </div>
              </Reveal>

              <div className="about-__social flex w-full">
                {SOCIAL_CARDS.map((card) => (
                  <Reveal
                    key={card.id}
                    delay={card.delay}
                    {...('className' in card ? { className: card.className } : {})}
                  >
                    <AboutMeCard href={card.href} text={card.text}>
                      <Image src={card.icon} alt={card.alt} width={24} height={24} unoptimized />
                    </AboutMeCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
