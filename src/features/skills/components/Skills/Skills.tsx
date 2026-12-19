import { getTranslations } from 'next-intl/server';

// Same-feature co-located imports (boundaries disallow feature-public → feature*).
import { SkillCard } from '@/features/skills/components/SkillCard/SkillCard'; // eslint-disable-line boundaries/element-types -- SkillCard
import { DESIGN_SKILLS, DEV_WEB_SKILLS } from '@/features/skills/model/skills'; // eslint-disable-line boundaries/element-types -- model
import { cn } from '@/shared/lib/cn';
import { CodeIcon } from '@/shared/ui/icons/CodeIcon/CodeIcon';
import { PhotographIcon } from '@/shared/ui/icons/PhotographIcon/PhotographIcon';
import { Reveal } from '@/shared/ui/Reveal/Reveal';

// Co-located CSS module: boundaries classifies *.module.scss as `feature`, which
// feature-public cannot import without a foundation allowlist update.
// eslint-disable-next-line boundaries/element-types -- see comment above
import styles from './Skills.module.scss';

export async function Skills() {
  const t = await getTranslations('skills');

  return (
    <section id="skills" data-testid="skills" className="mt-10 lg:mt-20">
      <div className="container">
        <div className="lg:px-20">
          <Reveal
            as="h2"
            className="mb-4 text-center text-2xl font-semibold text-black-2 dark:text-white lg:mb-8 lg:text-3xl"
          >
            {t('title')}
          </Reveal>

          <div className="flex flex-wrap">
            <div className={cn(styles.left, 'mb-10 block w-full lg:mb-0 lg:w-1/2')}>
              <Reveal
                as="h3"
                delay={200}
                className="mb-2 flex items-center font-semibold text-primary lg:mb-4 lg:text-lg"
              >
                <span className="mr-2 rounded p-1 lg:mr-4">
                  <CodeIcon width={24} />
                </span>
                {t('devWeb.title')}
              </Reveal>
              <Reveal
                as="p"
                delay={400}
                className="text-sm text-gray-600 dark:text-gray-300 lg:pr-8 lg:text-base"
              >
                {t('devWeb.text')}
              </Reveal>

              <div className="mt-2 flex flex-wrap lg:mt-4">
                {DEV_WEB_SKILLS.map((skill, index) => (
                  <Reveal
                    key={skill.id}
                    delay={skill.delay}
                    className={cn('mb-2', index < DEV_WEB_SKILLS.length - 1 && 'mr-2')}
                  >
                    <SkillCard
                      alt={skill.alt}
                      image={skill.image}
                      hoverColor={skill.hoverColor}
                      width={skill.width}
                      height={skill.height}
                    />
                  </Reveal>
                ))}
              </div>
            </div>

            <div className={cn(styles.right, 'block w-full lg:w-1/2')}>
              <Reveal
                as="h3"
                delay={200}
                className="mb-2 flex items-center font-semibold text-additional-1 lg:mb-4 lg:text-lg"
              >
                <span className="mr-2 rounded p-1 lg:mr-4">
                  <PhotographIcon width={24} />
                </span>
                {t('design.title')}
              </Reveal>
              <Reveal
                as="p"
                delay={400}
                className="text-sm text-gray-600 dark:text-gray-300 lg:text-base"
              >
                {t('design.text')}
              </Reveal>

              <div className="mt-2 flex flex-wrap lg:mt-4">
                {DESIGN_SKILLS.map((skill, index) => (
                  <Reveal
                    key={skill.id}
                    delay={skill.delay}
                    className={cn('mb-2', index < DESIGN_SKILLS.length - 1 && 'mr-2')}
                  >
                    <SkillCard
                      alt={skill.alt}
                      image={skill.image}
                      hoverColor={skill.hoverColor}
                      width={skill.width}
                      height={skill.height}
                    />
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
