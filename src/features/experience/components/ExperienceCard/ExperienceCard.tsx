import Image from 'next/image';

import styles from '@/features/experience/components/ExperienceCard/ExperienceCard.module.scss';
import { resolveCompanyLogo } from '@/features/experience/model/company-logos';
import { type CardPosition, type Job } from '@/features/experience/model/experience.types';
import { cn } from '@/shared/lib/cn';
import { Reveal } from '@/shared/ui/Reveal/Reveal';

type ExperienceCardProps = {
  job: Job;
  position: CardPosition;
};

export function ExperienceCard({ job, position }: ExperienceCardProps) {
  const logo = resolveCompanyLogo(job.img);

  return (
    <Reveal>
      <div
        className={cn(
          styles.card,
          styles[position],
          'relative flex flex-col items-start border-gray-200 bg-white px-5 py-7 shadow-sm dark:border-black dark:bg-black-2 lg:flex-row lg:px-6 lg:py-10',
        )}
        data-testid="experience-card"
        data-position={position}
      >
        <div className={cn(styles.left, 'mb-4 mr-9 flex items-start lg:mb-0')}>
          <Reveal
            delay={500}
            as="picture"
            className="mr-2 flex items-center justify-center overflow-hidden rounded-full border-gray-400 dark:border-black"
          >
            <Image
              src={logo}
              alt={job.company}
              title={job.company}
              width={48}
              height={48}
              unoptimized
            />
          </Reveal>
          <div className="flex flex-col">
            <Reveal as="p" delay={300} className="font-semibold text-gray-600 dark:text-gray-400">
              {job.company}
            </Reveal>
            <Reveal as="small" delay={400} className="text-sm text-gray-500 dark:text-gray-600">
              {job.period}
            </Reveal>
          </div>
        </div>

        <div className={styles.right}>
          <Reveal as="h3" delay={200} className="mb-1 font-bold text-black dark:text-white lg:mb-2">
            {job.occupation}
          </Reveal>
          {job.functions.length > 0 ? (
            <ul className="text-gray-600 dark:text-gray-400">
              {job.functions.map((item) => (
                <Reveal key={item} as="li" delay={200} className="text-xs lg:text-sm">
                  {item}
                </Reveal>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
