import Image from 'next/image';

import styles from '@/features/portfolio/components/PortfolioProjectCard/PortfolioProjectCard.module.scss';
import { cn } from '@/shared/lib/cn';
import { Ripple } from '@/shared/ui/Ripple/Ripple';

import type { StaticImageData } from 'next/image';

type PortfolioProjectCardProps = {
  href: string;
  title: string;
  description: string;
  category: string;
  tag: string;
  image: StaticImageData;
  imageAlt: string;
  className?: string;
};

export function PortfolioProjectCard({
  href,
  title,
  description,
  category,
  tag,
  image,
  imageAlt,
  className,
}: PortfolioProjectCardProps) {
  return (
    <Ripple
      as="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="portfolio-card"
      className={cn(
        styles.project,
        'relative mb-4 flex cursor-pointer flex-col items-center overflow-hidden rounded bg-white dark:bg-black-2',
        className,
      )}
    >
      <picture className="relative flex w-full items-center justify-center px-8">
        <Image
          className="absolute"
          src={image}
          alt={imageAlt}
          width={image.width}
          height={image.height}
          unoptimized
        />
      </picture>
      <div className={cn(styles.content, 'px-2 pb-2 pt-16')}>
        <p className="text-sm">{title}</p>
        <p className="text-xs text-gray-400">{description}</p>
        <p className="inline-flex rounded-sm bg-white px-1 text-xs font-semibold text-success shadow-sm">
          {tag}
        </p>
      </div>
      <p
        className={cn(
          styles.category,
          'absolute rounded-sm bg-white p-1 text-xs font-semibold text-black shadow-sm',
        )}
      >
        {category}
      </p>
    </Ripple>
  );
}
