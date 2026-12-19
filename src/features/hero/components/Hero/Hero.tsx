import { getImageProps } from 'next/image';
import { getTranslations } from 'next-intl/server';

import imbImage from '@/assets/images/projects/imb.jpg';
import { getEmailHref } from '@/shared/config/socials';
import { cn } from '@/shared/lib/cn';
import { AnimateIn } from '@/shared/ui/AnimateIn/AnimateIn';
import { Button } from '@/shared/ui/Button/Button';
import { ArrowRightIcon } from '@/shared/ui/icons/ArrowRightIcon/ArrowRightIcon';
import { ChevronDownIcon } from '@/shared/ui/icons/ChevronDownIcon/ChevronDownIcon';
import { Ripple } from '@/shared/ui/Ripple/Ripple';

// Co-located CSS module: boundaries classifies *.module.scss as `feature`, which
// feature-public cannot import without a foundation allowlist update.
// eslint-disable-next-line boundaries/element-types -- see comment above
import styles from './Hero.module.scss';

const PROJECT_HREF = 'https://imobillenegocios.com.br/';

export async function Hero() {
  const t = await getTranslations('hero');
  // Use getImageProps + CSS background instead of <Image>: a next/image node inside
  // `hidden lg:flex` gets an empty src on mobile (sizes 0px / display:none) and hangs
  // the visual harness waiting on document.images forever.
  const {
    props: { src: projectImageSrc },
  } = getImageProps({
    src: imbImage,
    alt: t('project.title'),
    width: 768,
    height: 432,
    sizes: '(max-width: 1440px) 40vw, 500px',
  });

  return (
    <section
      data-testid="hero"
      className={cn(styles.hero, 'container flex items-center justify-between')}
    >
      <div className={cn(styles.left, 'flex w-full flex-col justify-center sm:w-auto')}>
        <div className={cn(styles.title, 'relative mb-6')}>
          <h1 className="relative text-2xl font-semibold text-black-2 dark:text-white lg:text-3xl">
            <AnimateIn as="span" animation="fadeInTop20" duration={600} className="flex pl-6">
              {t('presentation.0')}
              <br />
            </AnimateIn>
            <AnimateIn
              as="span"
              animation="fadeInTop20"
              delay={200}
              duration={600}
              className="flex pl-6"
            >
              {t('presentation.1')}
              <br />
            </AnimateIn>
            <AnimateIn
              as="span"
              animation="fadeInTop20"
              delay={400}
              duration={600}
              className="flex pl-6"
            >
              {t('presentation.2')}
            </AnimateIn>
          </h1>

          <p
            aria-hidden="true"
            className="absolute text-5xl font-semibold tracking-tighter text-gray-300 opacity-50 dark:text-gray-600 lg:text-7xl"
          >
            <AnimateIn
              as="span"
              animation="fadeIn"
              delay={200}
              duration={600}
              className="inline-flex whitespace-nowrap"
            >
              {t('welcome.0')}
            </AnimateIn>
            <br />
            <AnimateIn
              as="span"
              animation="fadeIn"
              delay={400}
              duration={600}
              className="inline-flex whitespace-nowrap"
            >
              {t('welcome.1')}
            </AnimateIn>
          </p>
        </div>

        <AnimateIn
          animation="fadeInTop20"
          delay={600}
          duration={600}
          className="mb-12 w-full sm:w-auto lg:mb-4"
        >
          <Ripple className="w-full sm:w-auto">
            <Button
              href={getEmailHref()}
              className="w-full px-4 py-2 text-sm font-semibold sm:w-auto"
            >
              {t('contact')}
              <ArrowRightIcon className="ml-2" width={20} />
            </Button>
          </Ripple>
        </AnimateIn>

        <AnimateIn
          animation="fadeInTop20"
          delay={600}
          duration={800}
          className={cn(
            styles.chevronMotion,
            'mx-auto flex size-12 items-center justify-center rounded-full text-primary dark:text-white',
          )}
        >
          <ChevronDownIcon width={24} />
        </AnimateIn>
      </div>

      <div
        className={cn(
          styles.right,
          'hidden px-8 py-24 lg:flex lg:flex-col lg:items-center lg:justify-center',
        )}
      >
        <div className={cn(styles.rightContent, 'px-8')}>
          <AnimateIn animation="fadeIn" duration={600}>
            <div
              className={cn(styles.picture, 'relative flex w-full items-center')}
              style={{ backgroundImage: `url(${projectImageSrc})` }}
              role="img"
              aria-label={t('project.title')}
            />
          </AnimateIn>
          <AnimateIn animation="fadeIn" duration={600}>
            <h2 className="mb-1 mt-2 px-4 text-sm font-semibold text-gray-100">
              {t('project.title')}
            </h2>
          </AnimateIn>
          <AnimateIn animation="fadeIn" duration={600}>
            <p className="px-4 text-xs text-gray-300">{t('project.description')}</p>
          </AnimateIn>
          <AnimateIn animation="fadeIn" duration={600}>
            <a
              href={PROJECT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mt-4 block text-right text-xs text-white"
            >
              {t('project.textLink')}
            </a>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
