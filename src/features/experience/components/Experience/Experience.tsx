import { getTranslations } from 'next-intl/server';

import styles from '@/features/experience/components/Experience/Experience.module.scss';
import { ExperienceCard } from '@/features/experience/components/ExperienceCard/ExperienceCard';
import { getCardPosition, parseJobs } from '@/features/experience/model/experience.types';
import { cn } from '@/shared/lib/cn';
import { Reveal } from '@/shared/ui/Reveal/Reveal';

export async function Experience() {
  const t = await getTranslations('experience');
  const jobs = parseJobs(t.raw('jobs'));

  return (
    <section id="experience" data-testid="experience" className="mt-10 lg:mt-20">
      <div className="container flex flex-col items-start lg:flex-row">
        <Reveal
          as="h2"
          className={cn(
            styles.title,
            'mb-4 text-2xl font-semibold text-black-2 dark:text-white lg:mb-8 lg:text-3xl',
          )}
        >
          {t('title')}
        </Reveal>

        <div className={styles.right}>
          {jobs.map((job, index) => (
            <ExperienceCard
              key={job.company}
              job={job}
              position={getCardPosition(index, jobs.length)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
