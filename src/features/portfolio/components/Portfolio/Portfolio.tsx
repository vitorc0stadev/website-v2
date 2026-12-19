import { getTranslations } from 'next-intl/server';

import styles from '@/features/portfolio/components/Portfolio/Portfolio.module.scss';
import { PortfolioProjectCard } from '@/features/portfolio/components/PortfolioProjectCard/PortfolioProjectCard';
import { portfolioProjects } from '@/features/portfolio/model/projects';
import { cn } from '@/shared/lib/cn';
import { Reveal } from '@/shared/ui/Reveal/Reveal';

export async function Portfolio() {
  const t = await getTranslations('portfolio');

  return (
    <section id="portfolio" data-testid="portfolio" className="mt-10 lg:mt-20">
      <div className="container">
        <div className="mb-4 flex flex-col items-center justify-between sm:flex-row lg:mb-8">
          <Reveal
            as="h2"
            className="mb-4 text-2xl font-semibold text-black-2 dark:text-white sm:mb-0 lg:text-3xl"
          >
            {t('title')}
          </Reveal>
        </div>

        <div className={cn(styles.projects, 'flex flex-wrap')}>
          {portfolioProjects.map((project, index) => (
            <Reveal key={project.key} delay={index * 100}>
              <PortfolioProjectCard
                href={project.link}
                title={project.title}
                description={t(`projects.${project.key}.description`)}
                category={t(`projects.${project.key}.category`)}
                tag={project.tag}
                image={project.image}
                imageAlt={project.title}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
